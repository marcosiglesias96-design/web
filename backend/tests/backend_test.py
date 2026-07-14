"""Backend tests for Glass Talleres API - iteration 2

Verifies /api/ health, bookings CRUD, chat SSE streaming (real GPT-5.2), and chat history.
"""
import os
import json
import uuid
import time
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
if not BASE_URL:
    # fall back to frontend .env
    from pathlib import Path
    fe_env = Path('/app/frontend/.env')
    if fe_env.exists():
        for line in fe_env.read_text().splitlines():
            if line.startswith('REACT_APP_BACKEND_URL='):
                BASE_URL = line.split('=', 1)[1].strip().rstrip('/')

assert BASE_URL, "REACT_APP_BACKEND_URL must be set"


@pytest.fixture(scope="module")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
def test_health_root(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("service") == "Glass Talleres"
    assert data.get("status") == "online"


# ---------- Bookings ----------
def test_booking_create_and_list(api):
    payload = {
        "name": "TEST_Iter2 User",
        "phone": "+34600111222",
        "vehicle": "BMW Serie 3 2022",
        "service": "Reparación de impacto",
    }
    r = api.post(f"{BASE_URL}/api/bookings", json=payload)
    assert r.status_code == 200, r.text
    created = r.json()
    assert created["name"] == payload["name"]
    assert created["phone"] == payload["phone"]
    assert created["vehicle"] == payload["vehicle"]
    assert created["service"] == payload["service"]
    assert "id" in created and isinstance(created["id"], str)
    assert created.get("status") == "pending"

    # Verify persistence via GET
    r2 = api.get(f"{BASE_URL}/api/bookings")
    assert r2.status_code == 200
    lst = r2.json()
    assert isinstance(lst, list)
    ids = [b["id"] for b in lst]
    assert created["id"] in ids


# ---------- Chat streaming (real GPT-5.2) ----------
def test_chat_stream_and_history(api):
    session_id = f"TEST_iter2_{uuid.uuid4().hex[:8]}"
    payload = {"session_id": session_id, "message": "Hola, cuanto tarda reparar un impacto?"}

    r = api.post(f"{BASE_URL}/api/chat", json=payload, stream=True, timeout=60)
    assert r.status_code == 200, r.text
    ct = r.headers.get("content-type", "")
    assert "text/event-stream" in ct, f"bad content-type: {ct}"

    deltas = []
    errors = []
    done_seen = False
    start = time.time()
    for raw in r.iter_lines(decode_unicode=True):
        if raw is None:
            continue
        if not raw:
            continue
        if raw.startswith("data:"):
            line = raw[5:].strip()
            try:
                evt = json.loads(line)
            except Exception:
                continue
            if "delta" in evt:
                deltas.append(evt["delta"])
            elif "error" in evt:
                errors.append(evt["error"])
            elif evt.get("done"):
                done_seen = True
                break
        if time.time() - start > 60:
            break

    assert not errors, f"Chat stream returned error events: {errors}"
    assert len(deltas) > 0, "No delta events streamed from GPT-5.2"
    joined = "".join(deltas)
    assert len(joined) > 5, f"Assistant reply too short: {joined!r}"

    # small pause to let backend flush assistant entry
    time.sleep(1.5)

    r2 = api.get(f"{BASE_URL}/api/chat/history/{session_id}")
    assert r2.status_code == 200
    hist = r2.json()
    roles = [h["role"] for h in hist]
    assert "user" in roles, f"user message not persisted: {hist}"
    assert "assistant" in roles, f"assistant message not persisted: {hist}"
    # find assistant content matches streamed
    assistant_entries = [h for h in hist if h["role"] == "assistant"]
    assert assistant_entries, "no assistant entry saved"
    assert len(assistant_entries[-1]["content"]) > 5
