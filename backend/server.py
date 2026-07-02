"""Efforts Solutions IT — minimal API.

Endpoints
─────────
GET  /api/            — service heartbeat
GET  /api/health      — health probe
POST /api/lead        — capture a website enquiry → MongoDB
GET  /api/leads/count — public count of submitted leads (for the live "active sessions"-style ticker on the homepage)

The frontend is a static React SPA, but having a real lead endpoint lets the
contact form persist enquiries instead of relying on a `mailto:` link.
"""

from datetime import datetime, timezone
from typing import Optional
import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field

# ── Database ────────────────────────────────────────────────────────────────
MONGO_URL = os.environ.get("MONGO_URL")
DB_NAME = os.environ.get("DB_NAME", "effortz")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]


# ── Models ──────────────────────────────────────────────────────────────────
class LeadIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=40)
    message: str = Field(min_length=1, max_length=4000)
    source: Optional[str] = Field(default="website", max_length=80)


class LeadOut(BaseModel):
    id: str
    received_at: str
    ok: bool = True


# ── App ─────────────────────────────────────────────────────────────────────
app = FastAPI(title="Efforts Solutions IT — API", version="2026.1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/")
async def root():
    return {
        "service": "efforts-solutions-it",
        "status": "operational",
        "version": "2026.1",
        "region": os.environ.get("DEPLOY_REGION", "me-central1"),
    }


@app.get("/api/health")
async def health():
    try:
        # Ping MongoDB to ensure the dependency is alive.
        await db.command("ping")
        mongo_ok = True
    except Exception:
        mongo_ok = False
    return {"ok": True, "mongo": mongo_ok}


@app.post("/api/lead", response_model=LeadOut, status_code=201)
async def create_lead(lead: LeadIn):
    """Capture a website enquiry into MongoDB."""
    now = datetime.now(timezone.utc)
    doc = lead.model_dump()
    doc["received_at"] = now.isoformat()

    try:
        result = await db.leads.insert_one(doc)
    except Exception as e:  # pragma: no cover
        raise HTTPException(status_code=503, detail=f"storage unavailable: {e}")

    return LeadOut(id=str(result.inserted_id), received_at=now.isoformat(), ok=True)


@app.get("/api/leads/count")
async def leads_count():
    """Public count of leads — used by the homepage ticker."""
    try:
        total = await db.leads.count_documents({})
    except Exception:
        total = 0
    return {"total": int(total)}
