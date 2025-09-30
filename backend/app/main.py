from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import Base, engine, SessionLocal
from .seed import seed
from .routers import products, categories, admin
from .auth import router as auth_router

app = FastAPI(title="LuksModa API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)
with SessionLocal() as db:
    seed(db)

app.include_router(auth_router)
app.include_router(products.router)
app.include_router(categories.router)
app.include_router(admin.router)

@app.get("/")
def ok():
    return {"status":"ok"}
