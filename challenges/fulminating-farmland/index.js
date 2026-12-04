import puzzle01 from "./puzzle.01.js";
import puzzle02 from "./puzzle.02.js";
import sample01 from "./sample.01.js";
import sample02 from "./sample.02.js";
import sample03 from "./sample.03.js";
import sample04 from "./sample.04.js";
import sample05 from "./sample.05.js";
import sample06 from "./sample.06.js";
import sample07 from "./sample.07.js";
import sample08 from "./sample.08.js";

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

function optimizeWaypoints({ waypoints, pattern = "roygbv" }) {
  let destinationWaypoint = null;
  let originWaypoint = pattern[0];
  let remainingWaypoints = waypoints;
  const optimizedWaypoints = { waypoints: "", distance: 0 };

  const patternWaypointIdx = Object.fromEntries(
    Array.from(pattern, (waypoint, index) => [waypoint, index + 1]),
  );

  while (optimizedWaypoints.waypoints.length < waypoints.length) {
    let distanceByWaypoint = [];

    for (let i = 0; i <= remainingWaypoints.length; i++) {
      destinationWaypoint = remainingWaypoints[i];

      if (destinationWaypoint === originWaypoint) {
        distanceByWaypoint = [
          ...distanceByWaypoint,
          { waypoint: destinationWaypoint, distance: pattern.length, index: i },
        ];

        continue;
      }

      distanceByWaypoint = [
        ...distanceByWaypoint,
        {
          waypoint: destinationWaypoint,
          distance:
            patternWaypointIdx[destinationWaypoint] > patternWaypointIdx[originWaypoint]
              ? patternWaypointIdx[destinationWaypoint] - patternWaypointIdx[originWaypoint]
              : patternWaypointIdx[pattern.slice(-1)] -
                patternWaypointIdx[originWaypoint] +
                patternWaypointIdx[destinationWaypoint],
          index: i,
        },
      ];
    }

    distanceByWaypoint.sort((a, b) => b.distance - a.distance);

    originWaypoint = distanceByWaypoint[0].waypoint;
    optimizedWaypoints.waypoints = `${optimizedWaypoints.waypoints}${distanceByWaypoint[0].waypoint}`;
    optimizedWaypoints.distance = optimizedWaypoints.distance + distanceByWaypoint[0].distance;

    remainingWaypoints = `${remainingWaypoints.slice(0, distanceByWaypoint[0].index)}${remainingWaypoints.slice(distanceByWaypoint[0].index + 1)}`;
  }

  return optimizedWaypoints;
}

fulminatingFarmland({ waypoints: sample01 });
fulminatingFarmland({ waypoints: sample02 });
fulminatingFarmland({ waypoints: sample03 });
fulminatingFarmland({ waypoints: sample04 });

fulminatingFarmland({ waypoints: puzzle01 });

optimizeWaypoints({ waypoints: sample05 });
optimizeWaypoints({ waypoints: sample06 });
optimizeWaypoints({ waypoints: sample07 });
optimizeWaypoints({ waypoints: sample08 });

optimizeWaypoints({ waypoints: puzzle02 });
