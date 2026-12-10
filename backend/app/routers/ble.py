from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Detection, BLEDevice, FamilyMember, SeparationAlert, Family
from app.schemas import DetectionIn

router = APIRouter(prefix="/ble", tags=["BLE"])

@router.post("/detections")
def receive_detection(data: DetectionIn, db: Session = Depends(get_db)):
    device = db.query(BLEDevice).filter_by(device_code=data.device_id, active=True).first()
    if not device: raise HTTPException(404, "Unknown or inactive BLE device")
    detected_at = data.timestamp or datetime.utcnow()
    row = Detection(device_code=data.device_id, receiver_code=data.receiver_id,
                    zone_code=data.zone_id, rssi=data.rssi, detected_at=detected_at)
    db.add(row); db.commit()
    return {"message": "Detection stored", "detection_id": row.id}

@router.get("/device/{device_id}/history")
def device_history(device_id: str, db: Session = Depends(get_db)):
    rows = db.query(Detection).filter_by(device_code=device_id).order_by(Detection.detected_at.desc()).limit(100).all()
    return [{"device_id": r.device_code, "receiver_id": r.receiver_code, "zone_id": r.zone_code,
             "rssi": r.rssi, "timestamp": r.detected_at} for r in rows]

@router.get("/family/{family_id}/status")
def family_status(family_id: int, db: Session = Depends(get_db)):
    family = db.get(Family, family_id)
    if not family: raise HTTPException(404, "Family not found")
    result = []
    for member in family.members:
        latest = None
        for device in member.devices:
            found = db.query(Detection).filter_by(device_code=device.device_code).order_by(Detection.detected_at.desc()).first()
            if found and (latest is None or found.detected_at > latest.detected_at): latest = found
        result.append({"member_id": member.id, "name": member.name,
                       "device_ids": [d.device_code for d in member.devices],
                       "last_zone": latest.zone_code if latest else None,
                       "last_detected": latest.detected_at if latest else None})
    return {"family_id": family_id, "members": result}

@router.post("/check-separation/{family_id}")
def check_separation(family_id: int, db: Session = Depends(get_db)):
    # Demo rule only: compare recent zones. A zone difference is NOT proof that a person is missing.
    family = db.get(Family, family_id)
    if not family: raise HTTPException(404, "Family not found")
    recent = {}
    cutoff = datetime.utcnow() - timedelta(minutes=2)
    for member in family.members:
        detections = []
        for device in member.devices:
            detections += db.query(Detection).filter(Detection.device_code == device.device_code,
                         Detection.detected_at >= cutoff).all()
        if detections:
            recent[member.name] = max(detections, key=lambda x: x.detected_at).zone_code
    zones = set(recent.values())
    if len(zones) > 1:
        alert = SeparationAlert(family_id=family_id, details=f"Recent members detected in zones: {recent}")
        db.add(alert); db.commit()
        return {"possible_separation": True, "requires_human_verification": True, "members": recent, "alert_id": alert.id}
    return {"possible_separation": False, "members": recent}
