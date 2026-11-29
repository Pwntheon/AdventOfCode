import load from "utils/input";
import pipe from "utils/pipe";
import test from "utils/test"
import { lines, map, split, sum } from "utils/helpers";

// Create pipe. Add input parsing steps with .then()
const parseInput = pipe<string>()
  .then(lines)
  .then(split("x"))
  .then(l => l.map(v => v.map(i => parseInt(i, 10))));

function getSides(dimensions: number[]) {
  if (dimensions.length !== 3) throw "Malformed input";
  return [
    dimensions[0] * dimensions[1],
    dimensions[0] * dimensions[2],
    dimensions[1] * dimensions[2]
  ].sort((a, b) => a - b);
}

function getPaperNeeds(sides: number[]) {
  if (sides.length !== 3) throw "Malformed input";
  return sides[0] + sum(sides.map(s => s * 2));
}

function getVolume(sides: number[]) {
  return sides.reduce((a, b) => a * b, 1);
}

function getBaseRibbonLength(dimensions: number[]) {
  if (dimensions.length !== 3) throw "Malformed input";
  return dimensions[0] * 2 + dimensions[1] * 2;
}

// Load data, and expose testing functions.
// data is loaded from ./input.txt
// loadRaw uses an inline string to load data, useful for short examples
// loadFile loads content of ./{filename} useful for more elaborate examples
const { data, loadRaw, loadFile } = load(parseInput);

const part1 = (input: typeof data) => {
  const solver = pipe<typeof data>()
    .then(map(getSides))
    .then(map(getPaperNeeds))
    .then(sum);

  let result = solver(input);

  // result = "Not solved";
  return result;
};

const part2 = (input: typeof data) => {
  const volumeSolver = pipe<typeof data>()
    .then(map(box => box.toSorted((a, b) => a - b)))
    .then(map(getVolume));

  const baseRibbonLengthSolver = pipe<typeof data>()
    .then(map(box => box.toSorted((a, b) => a - b)))
    .then(map(getBaseRibbonLength))


  let result = sum(volumeSolver(input)) + sum(baseRibbonLengthSolver(input));
  return result;
};

// Base test - check that input is not empty
test(load(d => d).data.length > 0, true, "Has input");
test(getSides([2, 3, 4]), [6, 8, 12], "getSides")
test(getPaperNeeds([6, 8, 12]), 58, "getPaperNeeds");
test(getVolume([2, 3, 4]), 24, "getVolume");
test(getBaseRibbonLength([2, 3, 4]), 10, "getBaseRibbonLength");
test(getVolume([1, 1, 10]), 10, "getVolume");
test(getBaseRibbonLength([1, 1, 10]), 4, "getBaseRibbonLength");
test(getVolume([3, 3, 3]), 27, "getVolume");
test(getBaseRibbonLength([3, 3, 3]), 12, "getBaseRibbonLength");

// Time and log results
console.time("Part 1");
const resultA = part1(data);
console.timeEnd("Part 1");
console.log("First answer:", resultA);

console.time("Part 2");
const resultB = part2(data);
console.timeEnd("Part 2");
console.log("Second answer:", resultB);
