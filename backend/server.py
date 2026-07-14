from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
import json
from pathlib import Path
from datetime import datetime, timezone
from typing import List, Optional
from pydantic import BaseModel, Field, EmailStr

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

app = FastAPI(title="Glass Talleres API")
api_router = APIRouter(prefix="/api")

# ---------- MODELS ----------
class Booking(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    vehicle: str
    service: str
    insurance: Optional[str] = None
    message: Optional[str] = None
    preferred_date: Optional[str] = None
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class BookingCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    vehicle: str
    service: str
    insurance: Optional[str] = None
    message: Optional[str] = None
    preferred_date: Optional[str] = None

class QuoteRequest(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    vehicle_make: str
    vehicle_model: str
    vehicle_year: Optional[str] = None
    damage_type: str
    description: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class QuoteCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    vehicle_make: str
    vehicle_model: str
    vehicle_year: Optional[str] = None
    damage_type: str
    description: Optional[str] = None

class ChatMessage(BaseModel):
    session_id: str
    message: str

class ChatHistoryEntry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    role: str
    content: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ---------- ROUTES ----------
@api_router.get("/")
async def root():
    return {"service": "Glass Talleres", "status": "online"}


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    await db.bookings.insert_one(booking.model_dump())
    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings():
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


@api_router.post("/quotes", response_model=QuoteRequest)
async def create_quote(payload: QuoteCreate):
    quote = QuoteRequest(**payload.model_dump())
    await db.quotes.insert_one(quote.model_dump())
    return quote


@api_router.get("/quotes", response_model=List[QuoteRequest])
async def list_quotes():
    docs = await db.quotes.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


SYSTEM_PROMPT = """Eres el asistente virtual de Glass Talleres, especialistas en reparación y sustitución de lunas de automóvil en España.

Información clave:
- Servicios: Reparación de impactos, Sustitución de parabrisas, Calibración ADAS, Reparación de elevalunas.
- Vehículos: turismos, SUV, furgonetas, camiones, agrícolas, industriales y especiales.
- Concertados con TODAS las aseguradoras (Mapfre, Mutua Madrileña, Línea Directa, Allianz, AXA, Reale, Zurich, etc.). Franquicia habitual: 0€ si el seguro cubre lunas.
- Reparación de impacto (si menor a una moneda de 2€ y fuera del campo de visión): 30-45 min, garantía de por vida.
- Sustitución completa: 2-3 horas, cristal homologado, adhesivos de secado rápido.
- Calibración ADAS: OBLIGATORIA tras sustituir parabrisas en vehículos modernos. Estática y dinámica disponibles.
- Cobertura nacional. Horario: L-V 8:30-19:00, S 9:00-14:00.
- Coche de sustitución gratuito con ciertas aseguradoras.

Reglas:
- Responde SIEMPRE en español, tono profesional, cercano y directo. Máximo 3-4 frases por respuesta.
- Si preguntan precios exactos, indica que depende del vehículo y aseguradora y ofrece pedir un presupuesto gratuito.
- Anima a reservar cita o solicitar presupuesto cuando sea oportuno.
- Nunca inventes datos técnicos que no sepas: deriva al equipo humano vía WhatsApp o llamada."""


@api_router.post("/chat")
async def chat_stream(payload: ChatMessage):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(500, "LLM key not configured")

    # persist user message
    user_entry = ChatHistoryEntry(session_id=payload.session_id, role="user", content=payload.message)
    await db.chat_history.insert_one(user_entry.model_dump())

    async def event_generator():
        assistant_buffer = []
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=payload.session_id,
                system_message=SYSTEM_PROMPT,
            ).with_model("openai", "gpt-5.2")

            async for ev in chat.stream_message(UserMessage(text=payload.message)):
                if isinstance(ev, TextDelta):
                    assistant_buffer.append(ev.content)
                    data = json.dumps({"delta": ev.content})
                    yield f"data: {data}\n\n"
                elif isinstance(ev, StreamDone):
                    break
            yield f"data: {json.dumps({'done': True})}\n\n"
        except Exception as e:
            logging.exception("chat stream error")
            yield f"data: {json.dumps({'error': str(e)})}\n\n"
        finally:
            if assistant_buffer:
                assistant_entry = ChatHistoryEntry(
                    session_id=payload.session_id,
                    role="assistant",
                    content="".join(assistant_buffer),
                )
                await db.chat_history.insert_one(assistant_entry.model_dump())

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no", "Connection": "keep-alive"},
    )


@api_router.get("/chat/history/{session_id}", response_model=List[ChatHistoryEntry])
async def get_chat_history(session_id: str):
    docs = await db.chat_history.find({"session_id": session_id}, {"_id": 0}).sort("created_at", 1).to_list(500)
    return docs


# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
