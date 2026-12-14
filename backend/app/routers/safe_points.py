import secrets
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import SafePoint, Reunification, MissingCase
from app.schemas import SafePointIn, ReunificationIn

router = APIRouter(tags=["Safe Points and Reunification"])

@router.post("/safe-points")
def create_safe_point(data: SafePointIn, db: Session = Depends(get_db)):
    p = SafePoint(**data.model_dump()); db.add(p); db.commit(); db.refresh(p)
    return {"safe_point_id": p.id, "name": p.name}

@router.get("/safe-points")
def list_safe_points(db: Session = Depends(get_db)):
    return db.query(SafePoint).all()

@router.post("/reunification")
def create_reunification(data: ReunificationIn, db: Session = Depends(get_db)):
    if not db.get(MissingCase, data.case_id): raise HTTPException(404, "Case not found")
    r = Reunification(**data.model_dump()); db.add(r); db.commit(); db.refresh(r)
    return {"reunification_id": r.id, "verification_status": r.verification_status}

@router.post("/reunification/{record_id}/complete")
def complete_handover(record_id: int, db: Session = Depends(get_db)):
    r = db.get(Reunification, record_id)
    if not r: raise HTTPException(404, "Record not found")
    if r.verification_status != "verified":
        raise HTTPException(400, "Guardian must be verified before handover")
    r.completed_at = datetime.utcnow()
    case = db.get(MissingCase, r.case_id)
    case.status = "reunited"
    db.commit()
    return {"message": "Handover recorded", "case_status": case.status}
