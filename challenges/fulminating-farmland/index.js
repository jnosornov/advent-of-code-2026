import sample01 from "./sample.01.js";
import sample02 from "./sample.02.js";
import sample03 from "./sample.03.js";
import sample04 from "./sample.04.js";
import puzzle from "./puzzle.js";

function fulminatingFarmland(waypoints) {
  let robotTravelDistance = 0;
  const WAYPOINTS_PATTERN = "roygbv";
  let waypointsWindow = `${WAYPOINTS_PATTERN}${WAYPOINTS_PATTERN[0]}`;

  for (let i = 0; i <= waypoints.length - 1; i++) {
    for (let j = 0; j <= waypointsWindow.length - 1; j++) {
      const isWaypoint = waypointsWindow[j] == waypoints[i] && j !== 0;
      if (!isWaypoint) continue;

      robotTravelDistance += j;

      const head = waypointsWindow.slice(j, -1);
      const tail = `${waypointsWindow.slice(0, j)}${head[0] || waypointsWindow[0]}`;
      waypointsWindow = `${head}${tail}`;

      break;
    }
  }

  return robotTravelDistance;
}

fulminatingFarmland(sample01);
fulminatingFarmland(sample02);
fulminatingFarmland(sample03);
fulminatingFarmland(sample04);

fulminatingFarmland(puzzle);
