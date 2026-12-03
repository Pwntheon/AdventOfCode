import { lines, map, split, splitSingle } from "utils/helpers";
import load from "utils/input";
import pipe from "utils/pipe";
import test from "utils/test"

// Create pipe. Add input parsing steps with .then()
const parseInput = pipe<string>()
  .then(splitSingle(""))
  .then(map(color => toModPos(color)));

function toModPos(color: string) {
    const result = {
      r: 0,
      o: 1,
      y: 2,
      g: 3,
      b: 4,
      v: 5
    }[color];
    if(result === undefined) throw("invalid input");
    return result;
}

// Load data, and expose testing functions.
// data is loaded from ./input.txt
// loadRaw uses an inline string to load data, useful for short examples
// loadFile loads content of ./{filename} useful for more elaborate examples
const {data, loadRaw, loadFile} = load(parseInput);

const part1 = (input: typeof data) => {
  
  let result = 0;
  for(const move of input) {
    let distance = (6 + move - (result % 6)) % 6;
    if(distance === 0) distance = 6;
    result += distance;
  }

  // result = "Not solved";
  return result;
};

const part2 = (input: typeof data) => {
  return (input.length * 6) - 5;
};

// Base test - check that input is not empty
test(load(d => d).data.length > 0, true, "Has input");
test(toModPos("o"), 1, "toModPos");

// Time and log results
console.time("Part 1");
const resultA = part1(data);
console.timeEnd("Part 1");
console.log("First answer:", resultA);

console.time("Part 2");
const resultB = part2(data);
console.timeEnd("Part 2");
console.log("Second answer:", resultB);
