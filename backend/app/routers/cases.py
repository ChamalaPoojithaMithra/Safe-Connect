from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import MissingCase, FoundReport
from app.schemas import MissingIn, FoundIn, StatusIn

router = APIRouter(prefix="/cases", tags=["Missing and Found"])

@router.post("/missing")
def create_missing(data: MissingIn, db: Session = Depends(get_db)):
    case = MissingCase(**data.model_dump())
    db.add(case); db.commit(); db.refresh(case)
    return {"case_id": case.id, "status": case.status}

@router.get("/missing")
def list_missing(db: Session = Depends(get_db)):
    return db.query(MissingCase).order_by(MissingCase.created_at.desc()).all()

@router.get("/{case_id}")
def get_case(case_id: int, db: Session = Depends(get_db)):
    case = db.get(MissingCase, case_id)
    if not case: raise HTTPException(404, "Case not found")
    return case

@router.post("/found")
def create_found(data: FoundIn, db: Session = Depends(get_db)):
    report = FoundReport(**data.model_dump())
    db.add(report); db.commit(); db.refresh(report)
    return {"found_report_id": report.id}

@router.put("/{case_id}/status")
def update_case_status(case_id: int, data: StatusIn, db: Session = Depends(get_db)):
    case = db.get(MissingCase, case_id)
    if not case: raise HTTPException(404, "Case not found")
    case.status = data.status
    db.commit()
    return {"case_id": case_id, "status": case.status}
