import sample01 from "./sample.01.js";
import sample02 from "./sample.02.js";
import sample03 from "./sample.03.js";
import sample04 from "./sample.04.js";
import puzzle from "./puzzle.js";

function fulminatingFarmland({ waypoints, pattern = "roygbv" }) {
  let distance = 0;
  let destinationWaypoint = null;
  let originWaypoint = pattern[0];

  const patternWaypointIdx = Object.fromEntries(
    Array.from(pattern, (waypoint, index) => [waypoint, index + 1]),
  );

  for (let i = 0; i < waypoints.length; i++) {
    destinationWaypoint = waypoints[i];

    if (destinationWaypoint === originWaypoint) {
      distance += pattern.length;
      originWaypoint = destinationWaypoint;
      continue;
    }

    distance +=
      patternWaypointIdx[destinationWaypoint] > patternWaypointIdx[originWaypoint]
        ? patternWaypointIdx[destinationWaypoint] - patternWaypointIdx[originWaypoint]
        : patternWaypointIdx[pattern.slice(-1)] -
          patternWaypointIdx[originWaypoint] +
          patternWaypointIdx[destinationWaypoint];

    originWaypoint = destinationWaypoint;
  }

  return distance;
}

fulminatingFarmland({ waypoints: sample01 });
fulminatingFarmland({ waypoints: sample02 });
fulminatingFarmland({ waypoints: sample03 });
fulminatingFarmland({ waypoints: sample04 });

fulminatingFarmland({ waypoints: puzzle });
