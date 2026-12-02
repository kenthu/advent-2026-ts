import assert from "node:assert/strict";

import { readLines } from "#lib/input.ts";

const solutionDir = import.meta.dirname;

/**
 * @returns array of (id, count) tuples, with most common IDs at top
 */
const processInput = (file: string) => {
  const ids = readLines(`${solutionDir}/${file}`);
  const counts: Record<string, number> = {};

  for (const id of ids) {
    if (id in counts) {
      counts[id]++;
    } else {
      counts[id] = 1;
    }
  }

  return Object.entries(counts).toSorted((a, b) => b[1] - a[1]);
};

const part1 = (file: string): number => {
  const sortedCounts = processInput(file);

  return Number(sortedCounts[0][0]) * Number(sortedCounts[1][0]) * Number(sortedCounts[2][0]);
};

const part2 = (file: string): number => {
  const sortedCounts = processInput(file);

  return (
    Number(sortedCounts[sortedCounts.length - 1][0]) *
    Number(sortedCounts[sortedCounts.length - 2][0]) *
    Number(sortedCounts[sortedCounts.length - 3][0])
  );
};

if (import.meta.main) {
  console.log("p1 test", part1("test-input.txt"));
  console.log("p1     ", part1("input.txt"));
  console.log("p2 test", part2("test-input.txt"));
  console.log("p2     ", part2("input.txt"));

  // Answers
  assert.equal(part1("test-input.txt"), 186276);
  assert.equal(part1("input.txt"), 183804900);
  assert.equal(part2("test-input.txt"), 193050);
  assert.equal(part2("input.txt"), 205555632);
}
