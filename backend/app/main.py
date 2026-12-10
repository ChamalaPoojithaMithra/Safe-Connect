from fastapi import FastAPI
from app.config import settings
from app.database import Base, engine
from app.routers import families, ble, cases, cameras, volunteers, safe_points, admin, auth

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name, version="1.0.0")

for module in (auth, families, ble, cases, cameras, volunteers, safe_points, admin):
    app.include_router(module.router)

@app.get("/")
def home():
    return {"message": "SAFEConnect backend is running", "docs": "/docs"}

@app.get("/health")
def health():
    return {"status": "ok"}
