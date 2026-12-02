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

const getPart2Answer = (originalProgram: string): number => {
  const originalProgramAsArray = originalProgram.split("") as Color[];

  /**
   * Count of each available instruction. Instructions are stored as indexes instead of colors, to
   * simplify later lookups
   */
  const availableInstructions: Record<number, number> = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  for (const instruction of originalProgramAsArray) {
    const index = COLOR_INDEX_MAP[instruction];
    availableInstructions[index]++;
  }

  let index: number = 0;
  let totalDistanceMoved = 0;

  while (true) {
    let foundBestInstruction = false;
    for (let indexToCheck = index; indexToCheck > index - 6; indexToCheck--) {
      const indexToCheckAdjusted = (indexToCheck + 6) % 6;
      if (availableInstructions[indexToCheckAdjusted] > 0) {
        totalDistanceMoved += getDistanceMoved(index, indexToCheckAdjusted);
        index = indexToCheckAdjusted;
        availableInstructions[indexToCheckAdjusted]--;
        foundBestInstruction = true;
        break;
      }
    }
    if (!foundBestInstruction) {
      break;
    }
  }

  return totalDistanceMoved;
};

const part2 = (file: string): number => {
  const originalProgram = processInput(file);
  return getPart2Answer(originalProgram.join(""));
};

if (import.meta.main) {
  console.log("p1 test  ", part1("test-input.txt"));
  console.log("p1       ", part1("input.txt"));
  console.log("p2 test 1", getPart2Answer("rybryb"));
  console.log("p2 test 2", getPart2Answer("vrvbvg"));
  console.log("p2 test 3", getPart2Answer("groovyyoyo"));
  console.log("p2 test 4", getPart2Answer("roygbvroygbvroygbv"));
  console.log("p2       ", part2("input.txt"));

  // Answers
  assert.equal(part1("test-input.txt"), 16);
  assert.equal(part1("input.txt"), 3769);
  assert.equal(getPart2Answer("rybryb"), 32);
  assert.equal(getPart2Answer("vrvbvg"), 33);
  assert.equal(getPart2Answer("groovyyoyo"), 55);
  assert.equal(getPart2Answer("roygbvroygbvroygbv"), 103);
  assert.equal(part2("input.txt"), 6175);
}
