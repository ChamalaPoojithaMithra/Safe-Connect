
from ultralytics import YOLO
import cv2
from pathlib import Path


class PersonDetector:
    """Detect people in CCTV video frames using YOLO."""

    def __init__(self, model_name="yolov8n.pt", confidence=0.5):
        self.model = YOLO(model_name)
        self.confidence = confidence

    def detect(self, frame):
        """Detect people in a single frame."""

        results = self.model.predict(
            source=frame,
            conf=self.confidence,
            classes=[0],  # COCO class 0 = person
            verbose=False
        )

        detections = []

        for result in results:
            if result.boxes is None:
                continue

            for box in result.boxes:
                x1, y1, x2, y2 = box.xyxy[0].cpu().tolist()

                detections.append({
                    "class_name": "person",
                    "confidence": float(box.conf[0]),
                    "bbox": [
                        int(x1), int(y1),
                        int(x2), int(y2)
                    ]
                })

        return detections

    def draw_detections(self, frame, detections):
        """Draw bounding boxes around detected people."""

        output = frame.copy()

        for detection in detections:
            x1, y1, x2, y2 = detection["bbox"]
            confidence = detection["confidence"]

            cv2.rectangle(
                output,
                (x1, y1),
                (x2, y2),
                (0, 255, 0),
                2
            )

            label = f"Person: {confidence:.2f}"

            cv2.putText(
                output,
                label,
                (x1, max(y1 - 10, 20)),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                (0, 255, 0),
                2
            )

        return output


if __name__ == "__main__":
    video_path = (
        Path(__file__).parent.parent
        / "videos"
        / "sample.mp4"
    )

    detector = PersonDetector()

    cap = cv2.VideoCapture(str(video_path))

    if not cap.isOpened():
        raise FileNotFoundError(
            f"Unable to open video: {video_path}"
        )

    output_dir = (
        Path(__file__).parent.parent
        / "outputs"
    )
    output_dir.mkdir(parents=True, exist_ok=True)

    frame_number = 0
    saved_count = 0

    try:
        while True:
            success, frame = cap.read()

            if not success:
                break

            # Process every 15th frame
            if frame_number % 15 == 0:
                detections = detector.detect(frame)

                output_frame = detector.draw_detections(
                    frame, detections
                )

                output_path = (
                    output_dir
                    / f"detection_{frame_number:05d}.jpg"
                )

                cv2.imwrite(str(output_path), output_frame)

                print(
                    f"Frame {frame_number}: "
                    f"{len(detections)} people detected"
                )

                saved_count += 1

            frame_number += 1

    finally:
        cap.release()

    print(f"\nDetection completed. Processed {saved_count} frames.")
    print(f"Results saved in: {output_dir}")
