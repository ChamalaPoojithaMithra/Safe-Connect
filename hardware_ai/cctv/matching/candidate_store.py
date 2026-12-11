
import json
from pathlib import Path
from datetime import datetime


class CandidateStore:

    def __init__(self):
        self.output_file = (
            Path(__file__).resolve().parents[1]
            / "outputs"
            / "candidates.json"
        )

        self.output_file.parent.mkdir(
            parents=True,
            exist_ok=True
        )

    def load_candidates(self):

        if not self.output_file.exists():
            return []

        with open(self.output_file, "r") as file:
            return json.load(file)

    def save_candidate(
        self,
        track_id,
        camera_id,
        attributes,
        evidence_path
    ):

        candidates = self.load_candidates()

        # Avoid duplicate entries for the same track
        if any(
            item["track_id"] == track_id
            and item["camera_id"] == camera_id
            for item in candidates
        ):
            return

        candidate = {
            "track_id": track_id,
            "camera_id": camera_id,
            "upper_color": attributes["upper_color"],
            "lower_color": attributes["lower_color"],
            "timestamp": datetime.now().isoformat(),
            "evidence_path": evidence_path,
            "review_required": True
        }

        candidates.append(candidate)

        with open(self.output_file, "w") as file:
            json.dump(candidates, file, indent=4)

        print(f"Candidate stored: Track ID {track_id}")


if __name__ == "__main__":

    store = CandidateStore()

    store.save_candidate(
        track_id=1,
        camera_id="CAM_01",
        attributes={
            "upper_color": "blue",
            "lower_color": "black"
        },
        evidence_path="sample_evidence.jpg"
    )

    print("Stored candidates:", store.load_candidates())
