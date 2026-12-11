
import cv2
from ultralytics import YOLO
from pathlib import Path
import sys

CCTV_DIR = Path(__file__).resolve().parents[1]
sys.path.append(str(CCTV_DIR))

from attributes.appearance_analyzer import AppearanceAnalyzer
from clips.evidence_capture import EvidenceCapture
from matching.candidate_store import CandidateStore


class PersonTracker:

    def __init__(self, model_path="yolov8n.pt", confidence=0.5):
        self.model = YOLO(model_path)
        self.confidence = confidence

        self.appearance_analyzer = AppearanceAnalyzer()
        self.evidence_capture = EvidenceCapture()
        self.candidate_store = CandidateStore()

        self.saved_track_ids = set()

    def track_video(self, video_path):

        cap = cv2.VideoCapture(str(video_path))

        if not cap.isOpened():
            print("Could not open video.")
            return

        frame_count = 0

        while True:

            ret, frame = cap.read()

            if not ret:
                break

            results = self.model.track(
                frame,
                persist=True,
                tracker="bytetrack.yaml",
                conf=self.confidence,
                classes=[0],
                verbose=False
            )

            for result in results:

                if result.boxes is None or result.boxes.id is None:
                    continue

                boxes = result.boxes.xyxy.cpu().numpy()
                track_ids = result.boxes.id.int().cpu().tolist()

                for bbox, track_id in zip(boxes, track_ids):

                    attributes = self.appearance_analyzer.extract_attributes(
                        frame, bbox
                    )

                    x1, y1, x2, y2 = map(int, bbox)

                    label = (
                        f"ID {track_id} | "
                        f"{attributes['upper_color']} | "
                        f"{attributes['lower_color']}"
                    )

                    cv2.rectangle(
                        frame, (x1, y1), (x2, y2),
                        (0, 255, 0), 2
                    )

                    cv2.putText(
                        frame, label,
                        (x1, max(20, y1 - 10)),
                        cv2.FONT_HERSHEY_SIMPLEX,
                        0.45, (0, 255, 0), 1
                    )

                    if track_id not in self.saved_track_ids:

                        evidence_path = self.evidence_capture.save_frame(
                            frame,
                            track_id,
                            camera_id="CAM_01"
                        )

                        if evidence_path:

                            self.candidate_store.save_candidate(
                                track_id=track_id,
                                camera_id="CAM_01",
                                attributes=attributes,
                                evidence_path=evidence_path
                            )

                            self.saved_track_ids.add(track_id)

            frame_count += 1

            if frame_count % 15 == 0:

                output_dir = CCTV_DIR / "outputs" / "tracking"
                output_dir.mkdir(parents=True, exist_ok=True)

                cv2.imwrite(
                    str(output_dir / f"tracking_{frame_count:05d}.jpg"),
                    frame
                )

        cap.release()

        print("CCTV tracking and candidate storage completed.")


if __name__ == "__main__":

    video_path = CCTV_DIR / "videos" / "sample.mp4"

    tracker = PersonTracker()
    tracker.track_video(video_path)
