import { lines, map, sum } from "utils/helpers";
import load from "utils/input";
import pipe from "utils/pipe";
import test from "utils/test"


// Create pipe. Add input parsing steps with .then()
const parseInput = pipe<string>()
  .then(lines)

  /**
   * Theory: We basically ignore our printer.
   * 
   * We can just cut and overlay each barcode and look for collisions.
   * Collision is when two colors exist in the same index post-cut
   * 
   * R?G??G = R // cut 1
   *          ? // okay
   *          G // not okay
   * 
   * R?G??G = R? // cut 2
   *          G? // not okay
   * 
   * R?G??G = R?G // cut 3
   *          ??G // okay, and we're done
   */

function findMinimumInstructionsForPrint(barcode: string, barcodeLength = 8) {
  for(let cutSize = 1; cutSize < barcodeLength; ++cutSize) {
    const buckets: Record<string, string[]> = {};
    let validCut = true;
    for(let i = 0; i < barcodeLength; ++i) {
      const bucket = i % cutSize;
      buckets[bucket] = buckets[bucket] || [];
      let value = barcode.at(i);
      if(value && value !== "?") buckets[bucket].push(value); // Just ignore ?'s
      if(!isBucketValid(buckets[bucket])) {
        validCut = false;
        break;
      }
    }
    if(validCut) return cutSize;
  }
  return barcodeLength;
}

function isBucketValid(bucket: string[]) {
  const uniques = [... new Set(bucket)];
  return uniques.length <= 1;  
}

// Load data, and expose testing functions.
// data is loaded from ./input.txt
// loadRaw uses an inline string to load data, useful for short examples
// loadFile loads content of ./{filename} useful for more elaborate examples
const {data, loadRaw, loadFile} = load(parseInput);

const part1 = (input: typeof data) => {
  const solver = pipe<typeof data>()
    .then(map(findMinimumInstructionsForPrint))
    .then(sum)

  let result = solver(input);
  
  return result;
};

const part2 = (input: typeof data) => {
  const solver = pipe<typeof data>()

  const longBardode = solver(input).join("");
  return findMinimumInstructionsForPrint(longBardode, longBardode.length);
};

// Base test - check that input is not empty
test(load(d => d).data.length > 0, true, "Has input");

const example = loadRaw(`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`);
test(findMinimumInstructionsForPrint(example[0]), 3, "Example line 1");
test(findMinimumInstructionsForPrint(example[1]), 2, "Example line 2");
test(findMinimumInstructionsForPrint(example[2]), 5, "Example line 3");
test(findMinimumInstructionsForPrint(example[3]), 4, "Example line 4");
test(findMinimumInstructionsForPrint(example[4]), 1, "Example line 5");
test(findMinimumInstructionsForPrint(example[5]), 1, "Example line 6");

// Time and log results
console.time("Part 1");
const resultA = part1(data);
console.timeEnd("Part 1");
console.log("First answer:", resultA);

console.time("Part 2");
const resultB = part2(data);
console.timeEnd("Part 2");
console.log("Second answer:", resultB);
