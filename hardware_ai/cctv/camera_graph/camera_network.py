
from collections import deque


class CameraNetwork:

    def __init__(self):
        self.graph = {}

    def add_camera(self, camera_id, zone_name):
        if camera_id not in self.graph:
            self.graph[camera_id] = {
                "zone": zone_name,
                "connections": []
            }

    def connect_cameras(self, camera1, camera2):

        if camera1 not in self.graph or camera2 not in self.graph:
            print("Error: Both cameras must be registered.")
            return

        if camera2 not in self.graph[camera1]["connections"]:
            self.graph[camera1]["connections"].append(camera2)

        if camera1 not in self.graph[camera2]["connections"]:
            self.graph[camera2]["connections"].append(camera1)

    def get_nearby_cameras(self, camera_id):

        if camera_id not in self.graph:
            return []

        return self.graph[camera_id]["connections"]

    def find_camera_route(self, start, destination):

        if start not in self.graph or destination not in self.graph:
            return []

        queue = deque([[start]])
        visited = {start}

        while queue:

            path = queue.popleft()
            current = path[-1]

            if current == destination:
                return path

            for neighbour in self.graph[current]["connections"]:

                if neighbour not in visited:
                    visited.add(neighbour)
                    queue.append(path + [neighbour])

        return []


if __name__ == "__main__":

    network = CameraNetwork()

    network.add_camera("CAM_01", "Main Entrance")
    network.add_camera("CAM_02", "Registration Area")
    network.add_camera("CAM_03", "Food Court")
    network.add_camera("CAM_04", "Exit Gate")

    network.connect_cameras("CAM_01", "CAM_02")
    network.connect_cameras("CAM_02", "CAM_03")
    network.connect_cameras("CAM_03", "CAM_04")

    print("Nearby cameras:", network.get_nearby_cameras("CAM_02"))

    print(
        "Camera route:",
        network.find_camera_route("CAM_01", "CAM_04")
    )
