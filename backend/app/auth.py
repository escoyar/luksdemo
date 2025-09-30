from fastapi import APIRouter
from datetime import datetime, timedelta
from pydantic import BaseModel
from jose import jwt
import os

router = APIRouter(prefix="/auth", tags=["auth"])
JWT_SECRET = os.getenv("JWT_SECRET", "devsecret")
ALGO = "HS256"

class Creds(BaseModel):
    email: str
    password: str

@router.post("/login")
def login(creds: Creds):
    payload = {"sub": creds.email, "exp": datetime.utcnow() + timedelta(days=7)}
    token = jwt.encode(payload, JWT_SECRET, algorithm=ALGO)
    return {"access_token": token, "token_type": "bearer"}
