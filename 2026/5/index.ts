import { map, split, splitSingle } from "utils/helpers";
import load from "utils/input";
import pipe from "utils/pipe";
import test from "utils/test";

// Create pipe. Add input parsing steps with .then()
const parseInput = pipe<string>().then(splitSingle(" "));

type Operation = (n: string) => string;
function getOperation(buttonLabel: string): Operation {
  const digits = buttonLabel.match(/\d/g);
  const first = digits ? digits[0] : "0";
  const second = digits ? digits[1] : "0";

  // Backspace
  if (buttonLabel.includes("bksp"))
    return (n) => (n.length <= 1 ? "0" : n.slice(0, -1));

  // Octal
  if (buttonLabel.includes("oct")) return (n) => parseInt(n, 10).toString(8);

  // Replace
  if (buttonLabel.includes("->")) return (n) => n.replaceAll(first, second);

  // Division
  if (buttonLabel.includes("/"))
    return (n) =>
      Math.trunc(parseInt(n, 10) / parseInt(first, 10)).toString(10);

  // Multiplication
  if (buttonLabel.includes("*"))
    return (n) => (parseInt(n, 10) * parseInt(first, 10)).toString(10);

  // Append
  return (n) => (n === "0" ? first : `${n}${first}`);
}

function getAllSums(buttons: Operation[]) {
  const maxLength = 4;
  const stack = ["0"];
  const seen: string[] = [];

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) break;

    seen.push(current);
    buttons
      .map((button) => button(current))
      .forEach((newValue) => {
        if (
          newValue.length > maxLength ||
          seen.includes(newValue) ||
          stack.includes(newValue)
        )
          return;
        stack.push(newValue);
      });
  }
  return seen;
}

function getSums(
  buttons: Operation[],
  currentValue: string,
  opsRemaining: number,
): string[] {
  if (opsRemaining > 0) {
    const afterEachPress = buttons.map((button) => button(currentValue));
    return [
      ...new Set(
        afterEachPress.flatMap((val) =>
          getSums(buttons, val, opsRemaining - 1),
        ),
      ),
    ];
  }

  return [currentValue];
}

// Load data, and expose testing functions.
// data is loaded from ./input.txt
// loadRaw uses an inline string to load data, useful for short examples
// loadFile loads content of ./{filename} useful for more elaborate examples
const { data, loadRaw, loadFile } = load(parseInput);

const part1 = (input: typeof data) => {
  const buttons = input.map(getOperation);
  return getSums(buttons, "0", 3)
    .map((n) => parseInt(n, 10))
    .reduce((curr, acc) => curr + acc, 0);
};

const part2 = (input: typeof data) => {
  const buttons = input.map(getOperation);
  return getAllSums(buttons)
    .map((n) => parseInt(n, 10))
    .reduce((curr, acc) => curr + acc, 0)
  
};

// Base test - check that input is not empty
test(load((d) => d).data.length > 0, true, "Has input");

test(getOperation("[9]")("0"), "9", "Append button");
test(getOperation("[*3]")("4"), "12", "Multiply button");
test(getOperation("[/3]")("9"), "3", "Divide button");
test(getOperation("[1->3]")("141"), "343", "Replace button");
test(getOperation("[oct]")("123"), "173", "Oct button");
test(getOperation("[bksp]")("123"), "12", "Backspace button");

const exampleButtons = loadRaw(`[9] [*9] [/2] [1->9] [oct] [bksp]`).map(
  getOperation,
);
test(getSums(exampleButtons, "0", 0).join(","), "0", "getSums base case");
test(
  getSums(exampleButtons, "0", 1).join(","),
  "9,0",
  "getSums with one button press",
);

test(
  getSums(exampleButtons, "0", 3)
    .map((n) => parseInt(n, 10))
    .reduce((curr, acc) => curr + acc, 0),
  4268,
  "Example 1",
);
test(
  getAllSums(exampleButtons)
    .map((n) => parseInt(n, 10))
    .reduce((curr, acc) => curr + acc, 0),
  35332647,
  "All sums",
);

// Time and log results
console.time("Part 1");
const resultA = part1(data);
console.timeEnd("Part 1");
console.log("First answer:", resultA);

console.time("Part 2");
const resultB = part2(data);
console.timeEnd("Part 2");
console.log("Second answer:", resultB);
