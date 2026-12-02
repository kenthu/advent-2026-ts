import assert from "node:assert/strict";

import { readLines } from "#lib/input.ts";

const solutionDir = import.meta.dirname;

type Color = "r" | "o" | "y" | "g" | "b" | "v";

const processInput = (file: string): Color[] => {
  return readLines(`${solutionDir}/${file}`)[0].split("") as Color[];
};

const COLOR_INDEX_MAP: Record<Color, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const getDistanceMoved = (oldIndex: number, newIndex: number): number => {
  if (oldIndex === newIndex) return 6;
  return (newIndex - oldIndex + 6) % 6;
};

const part1 = (file: string): number => {
  const program = processInput(file);

  let index: number = 0;
  let totalDistanceMoved = 0;

  for (const instruction of program) {
    const newIndex = COLOR_INDEX_MAP[instruction];
    totalDistanceMoved += getDistanceMoved(index, newIndex);
    index = newIndex;
  }

  return totalDistanceMoved;
};

// const part2 = (file: string): number => {
//   const lines = processInput(file);
//   return -1;
// };

if (import.meta.main) {
  console.log("p1 test", part1("test-input.txt"));
  console.log("p1     ", part1("input.txt"));
  // console.log("p2 test", part2("test-input.txt"));
  // console.log("p2     ", part2("input.txt"));

  // Answers
  assert.equal(part1("test-input.txt"), 16);
  assert.equal(part1("input.txt"), 3769);
  // assert.equal(part2("test-input.txt"), 0);
  // assert.equal(part2("input.txt"), 0);
}
