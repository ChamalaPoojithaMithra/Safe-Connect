
class CandidateRanker:
    """Rank CCTV candidates using reported clothing colors."""

    def rank_candidates(self, reported, tracked_people):

        candidates = []

        for person in tracked_people:
            score = 0
            matched_attributes = []

            if (
                reported.get("upper_color")
                and reported["upper_color"] == person.get("upper_color")
            ):
                score += 50
                matched_attributes.append("upper clothing")

            if (
                reported.get("lower_color")
                and reported["lower_color"] == person.get("lower_color")
            ):
                score += 50
                matched_attributes.append("lower clothing")

            candidates.append({
                "track_id": person["track_id"],
                "score": score,
                "matched_attributes": matched_attributes,
                "review_required": True
            })

        return sorted(
            candidates,
            key=lambda candidate: candidate["score"],
            reverse=True
        )


if __name__ == "__main__":

    reported_description = {
        "upper_color": "blue",
        "lower_color": "black"
    }

    tracked_people = [
        {
            "track_id": 1,
            "upper_color": "blue",
            "lower_color": "black"
        },
        {
            "track_id": 2,
            "upper_color": "red",
            "lower_color": "black"
        },
        {
            "track_id": 3,
            "upper_color": "green",
            "lower_color": "white"
        }
    ]

    ranker = CandidateRanker()

    results = ranker.rank_candidates(
        reported_description,
        tracked_people
    )

    for candidate in results:
        print(candidate)
