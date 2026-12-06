import Grid from "utils/grid";
import load from "utils/input";
import pipe from "utils/pipe";
import test from "utils/test";
import Vec2i, { Unit } from "utils/vec2";

// Create pipe. Add input parsing steps with .then()
const parseInput = pipe<string>();

function* allBoxes(grid: Grid) {
  for (let x = 0; x < grid.width - 1; ++x) {
    for (let y = 0; y < grid.height - 1; ++y) {
      const topLeft = new Vec2i(x, y);
      const maxSize = Math.min(grid.width - topLeft.x, grid.height - topLeft.y);
      for (let size = 1; size < maxSize; ++size) {
        yield { topLeft, size };
      }
    }
  }
}

function *getSquares(grid: Grid, topLeft: Vec2i, size: number) {
  for(const potentialSquare of getAllRotations({
    a: topLeft,
    b: topLeft.add(Unit.E.mul(size)),
    c: topLeft.add(Unit.SE.mul(size)),
    d: topLeft.add(Unit.S.mul(size)),
  }, size)) {
    if(grid.at(potentialSquare.a) !== "#") continue;
    if(grid.at(potentialSquare.b) !== "#") continue;
    if(grid.at(potentialSquare.c) !== "#") continue;
    if(grid.at(potentialSquare.d) !== "#") continue;
    yield potentialSquare;
  }
}

type Square = {a: Vec2i, b: Vec2i, c: Vec2i, d: Vec2i};

function *getAllRotations(square: Square, size: number) {
  for(let i = 0; i < size; ++i) {
    yield {
      a: square.a.add(Unit.E.mul(i)),
      b: square.b.add(Unit.S.mul(i)),
      c: square.c.add(Unit.W.mul(i)),
      d: square.d.add(Unit.N.mul(i)),
    }
  }
}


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
  for (let size = 1; size < maxSize; ++size) {
    const topRight = topLeft.add(Unit.E.mul(size));
    if (grid.at(topRight) !== "#") continue;
    const bottomLeft = topLeft.add(Unit.S.mul(size));
    if (grid.at(bottomLeft) !== "#") continue;
    const bottomRight = topLeft.add(Unit.SE.mul(size));
    if (grid.at(bottomRight) !== "#") continue;
    result.push({ topLeft, size: size + 1 });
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
  const grid = new Grid(input);
  return allBoxes(grid).flatMap(box => getSquares(grid, box.topLeft, box.size)).toArray().length;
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
  "[0,0]x3 [0,0]x5",
  "Valid boxes with top left corner [0,0] in example 1",
);
test(findAllValidBoxes(example1).length, 5, "Example 1 should have 5 valid boxes");

const example2 = new Grid(`#####
#####
#####
#####
#####
`);
test(findAllValidBoxes(example2).length, 30, "Example 2 should have 30 valid boxes");

const example3 = new Grid(`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`);
const ex3Boxes = allBoxes(example3).flatMap(box => getSquares(example3, box.topLeft, box.size)).toArray();
test(ex3Boxes.length, 6, "Rotated boxes in example 3")

// Time and log results
console.time("Part 1");
const resultA = part1(data);
console.timeEnd("Part 1");
console.log("First answer:", resultA);

console.time("Part 2");
const resultB = part2(data);
console.timeEnd("Part 2");
console.log("Second answer:", resultB);
