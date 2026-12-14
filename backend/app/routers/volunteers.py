from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Volunteer, VolunteerAssignment
from app.schemas import VolunteerIn, AssignmentIn, StatusIn

router = APIRouter(prefix="/volunteers", tags=["Volunteers"])

@router.post("/register")
def register_volunteer(data: VolunteerIn, db: Session = Depends(get_db)):
    if db.query(Volunteer).filter_by(phone=data.phone).first(): raise HTTPException(409, "Phone already registered")
    v = Volunteer(**data.model_dump()); db.add(v); db.commit(); db.refresh(v)
    return {"volunteer_id": v.id, "name": v.name}

@router.get("/available")
def available_volunteers(db: Session = Depends(get_db)):
    return db.query(Volunteer).filter_by(available=True).all()

@router.post("/assign")
def assign_task(data: AssignmentIn, db: Session = Depends(get_db)):
    v = db.get(Volunteer, data.volunteer_id)
    if not v: raise HTTPException(404, "Volunteer not found")
    a = VolunteerAssignment(**data.model_dump()); db.add(a); db.commit(); db.refresh(a)
    return {"assignment_id": a.id, "status": a.status}

@router.put("/assignments/{assignment_id}/status")
def update_assignment(assignment_id: int, data: StatusIn, db: Session = Depends(get_db)):
    a = db.get(VolunteerAssignment, assignment_id)
    if not a: raise HTTPException(404, "Assignment not found")
    a.status = data.status; db.commit()
    return {"assignment_id": a.id, "status": a.status}
