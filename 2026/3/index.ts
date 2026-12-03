import Grid from "utils/grid";
import load from "utils/input";
import pipe from "utils/pipe";
import test from "utils/test";
import Vec2i, { Unit } from "utils/vec2";

// Create pipe. Add input parsing steps with .then()
const parseInput = pipe<string>();

// Find all #'s in the grid that have at least one row\column of space to the right\bottom for a box
function findValidTopLeftCorners(grid: Grid) {
  return grid.findAll("#").filter((n) => {
    const edgesTouched = grid.gridEdgesTouched(n);
    if (edgesTouched.includes("bottom")) return false;
    if (edgesTouched.includes("right")) return false;
    return true;
  });
}

// Find all valid boxes from a given position in the grid
function validBoxesFrom(grid: Grid, topLeft: Vec2i) {
  // Squares only, so lowest distance to the bottom\right edge is our max box size from here
  const maxSize = Math.min(grid.height - topLeft.y, grid.width - topLeft.x);

  const result: { topLeft: Vec2i; size: number }[] = [];

  // For each size, look for # in each corner
  // Using unit vectors multiplied by size to find the other corners
  for (let size = 2; size < maxSize; ++size) {
    const topRight = topLeft.add(Unit.E.mul(size));
    if (grid.at(topRight) !== "#") continue;
    const bottomLeft = topLeft.add(Unit.S.mul(size));
    if (grid.at(bottomLeft) !== "#") continue;
    const bottomRight = topLeft.add(Unit.SE.mul(size));
    if (grid.at(bottomRight) !== "#") continue;
    result.push({ topLeft, size });
  }
  return result;
}

function findAllValidBoxes(grid: Grid) {
  const topLeftCorners = findValidTopLeftCorners(grid);
  const boxes = topLeftCorners.map(topLeft => validBoxesFrom(grid, topLeft));
  return boxes.toArray().flat();
}

// Load data, and expose testing functions.
// data is loaded from ./input.txt
// loadRaw uses an inline string to load data, useful for short examples
// loadFile loads content of ./{filename} useful for more elaborate examples
const { data, loadRaw, loadFile } = load(parseInput);

const part1 = (input: typeof data) => {
  const grid = new Grid(input);

  return findAllValidBoxes(grid).length;
};

const part2 = (input: typeof data) => {
  const solver = pipe<typeof data>();

  let result = solver(input);

  result = "Not solved";
  return result;
};

// Base test - check that input is not empty
test(load((d) => d).data.length > 0, true, "Has input");

const example1 = new Grid(`#.#.#
.....
#.#.#
.....
#.#.#`);
test(
  findValidTopLeftCorners(example1)
    .toArray()
    .map((n) => n.toString())
    .join(""),
  "[0,0][2,0][0,2][2,2]",
  "Valid top left corners in example 1",
);
test(
  validBoxesFrom(example1, new Vec2i(0, 0)).map(
    (box) => `${box.topLeft.toString()}x${box.size}`,
  ).join(" "),
  "[0,0]x2 [0,0]x4",
  "Valid boxes with top left corner [0,0] in example 1",
);
test(findAllValidBoxes(example1).length, 5, "Example 1 should have 5 valid boxes");

// Time and log results
console.time("Part 1");
const resultA = part1(data);
console.timeEnd("Part 1");
console.log("First answer:", resultA);

console.time("Part 2");
const resultB = part2(data);
console.timeEnd("Part 2");
console.log("Second answer:", resultB);
