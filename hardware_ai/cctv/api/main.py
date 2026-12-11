
import sys
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ==================================================
# PATH CONFIGURATION
# ==================================================

CCTV_DIR = Path(__file__).resolve().parents[1]

if str(CCTV_DIR) not in sys.path:
    sys.path.insert(0, str(CCTV_DIR))


# ==================================================
# PROJECT IMPORTS
# ==================================================

from camera_graph.camera_network import CameraNetwork
from matching.candidate_store import CandidateStore
from matching.candidate_ranker import CandidateRanker


# ==================================================
# FASTAPI APPLICATION
# ==================================================

app = FastAPI(
    title="SAFEConnect CCTV Investigation API",
    description="CCTV person tracking, candidate matching and camera investigation",
    version="1.3.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Local prototype only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================================================
# CAMERA NETWORK INITIALIZATION
# ==================================================

camera_network = CameraNetwork()

camera_network.add_camera("CAM_01", "Main Entrance")
camera_network.add_camera("CAM_02", "Registration Area")
camera_network.add_camera("CAM_03", "Food Court")
camera_network.add_camera("CAM_04", "Exit Gate")

camera_network.connect_cameras("CAM_01", "CAM_02")
camera_network.connect_cameras("CAM_02", "CAM_03")
camera_network.connect_cameras("CAM_03", "CAM_04")


# ==================================================
# CANDIDATE STORAGE AND MATCHING
# ==================================================

candidate_store = CandidateStore()
ranker = CandidateRanker()


# ==================================================
# REQUEST MODELS
# ==================================================

class MissingPersonReport(BaseModel):
    upper_color: Optional[str] = None
    lower_color: Optional[str] = None


class InvestigationRequest(BaseModel):
    upper_color: Optional[str] = None
    lower_color: Optional[str] = None
    start_camera_id: Optional[str] = None
    destination_camera_id: Optional[str] = None


# ==================================================
# ROOT ENDPOINT
# ==================================================

@app.get("/")
def home():
    return {
        "message": "SAFEConnect CCTV Investigation API is running"
    }


# ==================================================
# HEALTH CHECK
# ==================================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "CCTV Investigation API"
    }


# ==================================================
# CAMERA ENDPOINTS
# ==================================================

@app.get("/cameras")
def get_cameras():
    return {
        "cameras": list(camera_network.graph.keys())
    }


@app.get("/cameras/{camera_id}/nearby")
def get_nearby_cameras(camera_id: str):

    if camera_id not in camera_network.graph:
        raise HTTPException(
            status_code=404,
            detail="Camera not found"
        )

    return {
        "camera_id": camera_id,
        "nearby_cameras": camera_network.get_nearby_cameras(camera_id)
    }


@app.get("/cameras/route/{start}/{destination}")
def get_camera_route(start: str, destination: str):

    if start not in camera_network.graph:
        raise HTTPException(
            status_code=404,
            detail="Start camera not found"
        )

    if destination not in camera_network.graph:
        raise HTTPException(
            status_code=404,
            detail="Destination camera not found"
        )

    route = camera_network.find_camera_route(start, destination)

    if not route:
        raise HTTPException(
            status_code=404,
            detail="No camera route found"
        )

    return {
        "start": start,
        "destination": destination,
        "route": route
    }


# ==================================================
# CANDIDATE ENDPOINTS
# ==================================================

@app.get("/candidates")
def get_candidates():

    candidates = candidate_store.load_candidates()

    return {
        "total_candidates": len(candidates),
        "candidates": candidates
    }


@app.get("/candidates/{track_id}")
def get_candidate_by_track(track_id: int):

    candidates = candidate_store.load_candidates()

    matching_candidates = [
        candidate
        for candidate in candidates
        if candidate.get("track_id") == track_id
    ]

    if not matching_candidates:
        raise HTTPException(
            status_code=404,
            detail="Candidate not found"
        )

    return {
        "track_id": track_id,
        "candidates": matching_candidates
    }


# ==================================================
# MISSING PERSON MATCHING ENDPOINT
# ==================================================

@app.post("/match")
def match_missing_person(report: MissingPersonReport):

    candidates = candidate_store.load_candidates()

    if not candidates:
        return {
            "message": "No CCTV candidates available",
            "total_candidates": 0,
            "matches": [],
            "human_review_required": True
        }

    results = ranker.rank_candidates(
        reported=report.model_dump(),
        tracked_people=candidates
    )

    return {
        "message": "CCTV candidate matching completed",
        "total_candidates": len(candidates),
        "matches": results,
        "human_review_required": True
    }


# ==================================================
# COMPLETE CCTV INVESTIGATION ENDPOINT
# ==================================================

@app.post("/investigate")
def investigate_person(report: InvestigationRequest):

    # Step 1: Load CCTV candidates
    candidates = candidate_store.load_candidates()

    # Step 2: Match reported clothing attributes
    reported_attributes = {
        "upper_color": report.upper_color,
        "lower_color": report.lower_color
    }

    if candidates:
        matches = ranker.rank_candidates(
            reported=reported_attributes,
            tracked_people=candidates
        )
    else:
        matches = []

    # Step 3: Prepare camera investigation route
    camera_route = None

    start = report.start_camera_id
    destination = report.destination_camera_id

    if bool(start) != bool(destination):
        raise HTTPException(
            status_code=400,
            detail="Provide both start and destination camera IDs"
        )

    if start and destination:

        if start not in camera_network.graph:
            raise HTTPException(
                status_code=404,
                detail="Start camera not found"
            )

        if destination not in camera_network.graph:
            raise HTTPException(
                status_code=404,
                detail="Destination camera not found"
            )

        camera_route = camera_network.find_camera_route(
            start,
            destination
        )

        if not camera_route:
            raise HTTPException(
                status_code=404,
                detail="No camera investigation route found"
            )

    # Step 4: Return investigation results
    return {
        "message": "CCTV investigation completed",
        "total_candidates": len(candidates),
        "total_matches": len(matches),
        "matches": matches,
        "camera_investigation": {
            "start_camera": start,
            "destination_camera": destination,
            "route": camera_route
        },
        "human_review_required": True,
        "identification_status": "Pending manual verification"
    }
