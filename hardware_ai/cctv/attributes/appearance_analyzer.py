
import cv2
import numpy as np


class AppearanceAnalyzer:
    """Extract basic clothing appearance attributes from a person."""

    def __init__(self):
        self.color_ranges = {
            "black": (0, 0, 0),
            "white": (0, 0, 255),
            "gray": (0, 0, 128),
            "red": (0, 255, 255),
            "orange": (15, 255, 255),
            "yellow": (30, 255, 255),
            "green": (60, 255, 255),
            "cyan": (90, 255, 255),
            "blue": (110, 255, 255),
            "purple": (140, 255, 255)
        }

    def classify_color(self, hsv_crop):
        """Estimate the dominant clothing color."""

        if hsv_crop.size == 0:
            return "unknown"

        h, s, v = cv2.split(hsv_crop)

        median_h = float(np.median(h))
        median_s = float(np.median(s))
        median_v = float(np.median(v))

        if median_v < 50:
            return "black"

        if median_s < 35:
            if median_v > 190:
                return "white"
            return "gray"

        if median_h < 10 or median_h >= 170:
            return "red"
        elif median_h < 22:
            return "orange"
        elif median_h < 35:
            return "yellow"
        elif median_h < 85:
            return "green"
        elif median_h < 100:
            return "cyan"
        elif median_h < 130:
            return "blue"
        else:
            return "purple"

    def extract_attributes(self, frame, bbox):
        """
        Extract upper and lower clothing colors.

        bbox format: [x1, y1, x2, y2]
        """

        height, width = frame.shape[:2]

        x1, y1, x2, y2 = map(int, bbox)

        # Keep bounding box inside image boundaries
        x1 = max(0, min(x1, width))
        x2 = max(0, min(x2, width))
        y1 = max(0, min(y1, height))
        y2 = max(0, min(y2, height))

        if x2 <= x1 or y2 <= y1:
            return {
                "upper_color": "unknown",
                "lower_color": "unknown"
            }

        person_crop = frame[y1:y2, x1:x2]

        person_height = person_crop.shape[0]
        person_width = person_crop.shape[1]

        # Approximate clothing regions
        upper_start = int(person_height * 0.20)
        upper_end = int(person_height * 0.60)

        lower_start = int(person_height * 0.60)
        lower_end = int(person_height * 0.95)

        # Ignore some edge pixels
        left = int(person_width * 0.15)
        right = int(person_width * 0.85)

        upper_crop = person_crop[
            upper_start:upper_end, left:right
        ]

        lower_crop = person_crop[
            lower_start:lower_end, left:right
        ]

        upper_hsv = cv2.cvtColor(
            upper_crop, cv2.COLOR_BGR2HSV
        )

        lower_hsv = cv2.cvtColor(
            lower_crop, cv2.COLOR_BGR2HSV
        )

        return {
            "upper_color": self.classify_color(upper_hsv),
            "lower_color": self.classify_color(lower_hsv)
        }


if __name__ == "__main__":
    analyzer = AppearanceAnalyzer()

    print("Appearance Analyzer initialized successfully.")
    print("Ready to analyse tracked person clothing.")
