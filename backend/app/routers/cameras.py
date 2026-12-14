from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Camera, Candidate, MissingCase
from app.schemas import CameraIn, CandidateIn, StatusIn

router = APIRouter(tags=["CCTV and AI"])

@router.post("/cameras/register")
def register_camera(data: CameraIn, db: Session = Depends(get_db)):
    if db.query(Camera).filter_by(camera_code=data.camera_code).first():
        raise HTTPException(409, "Camera already exists")
    camera = Camera(**data.model_dump()); db.add(camera); db.commit(); db.refresh(camera)
    return {"camera_id": camera.id, "camera_code": camera.camera_code}

@router.get("/cameras/zone/{zone_id}")
def cameras_in_zone(zone_id: str, db: Session = Depends(get_db)):
    return db.query(Camera).filter_by(zone_code=zone_id, active=True).all()

@router.post("/ai/search-request")
def ai_search_request(payload: dict):
    # Integration contract: forward authorised case_id and search description to Member 3's AI service.
    # Configure an HTTP client and Member 3's service URL when their AI API is ready.
    return {"accepted": True, "message": "Connect this endpoint to Member 3 POST /ai/search",
            "received": payload}

@router.post("/ai/candidates")
def save_candidate(data: CandidateIn, db: Session = Depends(get_db)):
    if not db.get(MissingCase, data.case_id): raise HTTPException(404, "Case not found")
    candidate = Candidate(**data.model_dump()); db.add(candidate); db.commit(); db.refresh(candidate)
    return {"candidate_id": candidate.id, "review_status": candidate.review_status}

@router.get("/cases/{case_id}/candidates")
def case_candidates(case_id: int, db: Session = Depends(get_db)):
    return db.query(Candidate).filter_by(case_id=case_id).all()

@router.put("/candidates/{candidate_id}/review")
def review_candidate(candidate_id: int, data: StatusIn, db: Session = Depends(get_db)):
    item = db.get(Candidate, candidate_id)
    if not item: raise HTTPException(404, "Candidate not found")
    if data.status not in ("confirmed", "rejected", "pending"):
        raise HTTPException(400, "Invalid review status")
    item.review_status = data.status; db.commit()
    return {"candidate_id": candidate_id, "review_status": item.review_status}
