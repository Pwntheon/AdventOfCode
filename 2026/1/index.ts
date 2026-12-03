import { lines, map, toMap } from "utils/helpers";
import load from "utils/input";
import pipe from "utils/pipe";
import test from "utils/test";

// Create pipe. Add input parsing steps with .then()
const parseInput = pipe<string>().then(lines);

// Load data, and expose testing functions.
// data is loaded from ./input.txt
// loadRaw uses an inline string to load data, useful for short examples
// loadFile loads content of ./{filename} useful for more elaborate examples
const { data, loadRaw, loadFile } = load(parseInput);

const part1 = (input: typeof data) => {
  
  const solver = pipe<typeof data>()
    .then(toMap<string, number>((a => a), ((a, acc) =>(acc.get(a) || 0) +1)));

    const counts = solver(input);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return sorted.slice(0, 3).reduce((acc, curr) => acc * parseInt(curr[0], 10), 1)
};

const part2 = (input: typeof data) => {
  const counts: Map<string, number> = new Map();
  input.forEach((e) => counts.set(e, (counts.get(e) || 0) + 1));

  const sorted = [...counts.entries()].sort((a, b) => a[1] - b[1]);
  return sorted.slice(0, 3).reduce((acc, curr) => acc * parseInt(curr[0], 10), 1)
};

// Base test - check that input is not empty
test(load((d) => d).data.length > 0, true, "Has input");

// Time and log results
console.time("Part 1");
const resultA = part1(data);
console.timeEnd("Part 1");
console.log("First answer:", resultA);

console.time("Part 2");
const resultB = part2(data);
console.timeEnd("Part 2");
console.log("Second answer:", resultB);
