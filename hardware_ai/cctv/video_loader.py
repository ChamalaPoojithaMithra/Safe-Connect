
import cv2
import os
from pathlib import Path


class VideoLoader:
    """Load CCTV videos and extract frames using OpenCV."""

    def __init__(self, video_path):
        self.video_path = Path(video_path)
        self.cap = None

    def open_video(self):
        """Open and validate the video file."""

        if not self.video_path.exists():
            raise FileNotFoundError(
                f"Video file not found: {self.video_path}"
            )

        self.cap = cv2.VideoCapture(str(self.video_path))

        if not self.cap.isOpened():
            raise ValueError("Unable to open video file.")

        return True

    def get_video_info(self):
        """Return video properties."""

        if self.cap is None or not self.cap.isOpened():
            self.open_video()

        fps = self.cap.get(cv2.CAP_PROP_FPS)
        total_frames = int(
            self.cap.get(cv2.CAP_PROP_FRAME_COUNT)
        )

        width = int(self.cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(self.cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

        duration = total_frames / fps if fps > 0 else 0

        return {
            "filename": self.video_path.name,
            "fps": fps,
            "total_frames": total_frames,
            "width": width,
            "height": height,
            "duration_seconds": round(duration, 2)
        }

    def extract_frames(self, frame_interval=1):
        """Extract frames at the specified interval."""

        if frame_interval < 1:
            raise ValueError("Frame interval must be at least 1.")

        if self.cap is None or not self.cap.isOpened():
            self.open_video()

        frame_count = 0

        while True:
            success, frame = self.cap.read()

            if not success:
                break

            if frame_count % frame_interval == 0:
                yield frame_count, frame

            frame_count += 1

    def release(self):
        """Release video resources."""

        if self.cap is not None:
            self.cap.release()
            self.cap = None


if __name__ == "__main__":
    video_path = Path(__file__).parent / "videos" / "sample.mp4"

    loader = VideoLoader(video_path)

    try:
        loader.open_video()

        print("Video opened successfully!")

        print("\nVideo Information:")
        for key, value in loader.get_video_info().items():
            print(f"{key}: {value}")

        print("\nExtracting frames...")

        for frame_number, frame in loader.extract_frames(
            frame_interval=30
        ):
            print(f"Extracted frame: {frame_number}")

    except (FileNotFoundError, ValueError) as error:
        print("Error:", error)

    finally:
        loader.release()
