from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models import Family, FamilyMember, BLEDevice, SeparationAlert, MissingCase, Volunteer, Camera

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):
    return {
        "total_families": db.query(func.count(Family.id)).scalar(),
        "total_members": db.query(func.count(FamilyMember.id)).scalar(),
        "ble_devices": db.query(func.count(BLEDevice.id)).scalar(),
        "separation_alerts": db.query(func.count(SeparationAlert.id)).scalar(),
        "open_missing_cases": db.query(func.count(MissingCase.id)).filter(MissingCase.status == "open").scalar(),
        "volunteers": db.query(func.count(Volunteer.id)).scalar(),
        "active_cameras": db.query(func.count(Camera.id)).filter(Camera.active == True).scalar()
    }
