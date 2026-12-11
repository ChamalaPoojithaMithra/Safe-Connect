
import cv2
from pathlib import Path
from datetime import datetime


class EvidenceCapture:

    def __init__(self):
        self.output_dir = (
            Path(__file__).resolve().parents[1]
            / "outputs" / "evidence"
        )
        self.output_dir.mkdir(parents=True, exist_ok=True)

    def save_frame(self, frame, track_id, camera_id="CAM_01"):

        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")

        filename = f"{camera_id}_person_{track_id}_{timestamp}.jpg"
        file_path = self.output_dir / filename

        success = cv2.imwrite(str(file_path), frame)

        if success:
            print(f"Evidence saved: {file_path}")
            return str(file_path)

        print("Error: Could not save image.")
        return None


if __name__ == "__main__":

    video_path = (
        Path(__file__).resolve().parents[1]
        / "videos" / "sample.mp4"
    )

    cap = cv2.VideoCapture(str(video_path))

    if not cap.isOpened():
        print("Could not open sample video.")
        exit()

    ret, frame = cap.read()
    cap.release()

    if ret:
        capture = EvidenceCapture()
        capture.save_frame(frame, track_id=1)
    else:
        print("Could not read a frame from video.")
