import assert from "node:assert/strict";

import { readGrid } from "#lib/input.ts";

const solutionDir = import.meta.dirname;

const processInput = (file: string) => {
  return readGrid(`${solutionDir}/${file}`);
};

const part1 = (file: string): number => {
  const grid = processInput(file);

  const height = grid.length;
  const width = grid[0].length;

  let numSquares = 0;

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      if (grid[row][col] !== "#") continue;

      for (let offset = 1; col + offset < width; offset++) {
        if (
          grid[row][col + offset] === "#" &&
          grid[row + offset]?.[col] === "#" &&
          grid[row + offset]?.[col + offset] === "#"
        ) {
          numSquares++;
        }
      }
    }
  }

  return numSquares;
};

// const part2 = (file: string): number => {
//   const lines = processInput(file);
//   return -1;
// };

if (import.meta.main) {
  console.log("p1 test 01", part1("test-input-01.txt"));
  console.log("p1 test 02", part1("test-input-02.txt"));
  console.log("p1 test 03", part1("test-input-03.txt"));
  console.log("p1 test 04", part1("test-input-04.txt"));
  console.log("p1 test 05", part1("test-input-05.txt"));
  console.log("p1 test 06", part1("test-input-06.txt"));
  console.log("p1 test 07", part1("test-input-07.txt"));
  console.log("p1 test 08", part1("test-input-08.txt"));
  console.log("p1 test 09", part1("test-input-09.txt"));
  console.log("p1 test 10", part1("test-input-10.txt"));
  console.log("p1        ", part1("input.txt"));
  // console.log("p2 test", part2("test-input.txt"));
  // console.log("p2     ", part2("input.txt"));

  // Answers
  assert.equal(part1("test-input-01.txt"), 1);
  assert.equal(part1("test-input-02.txt"), 1);
  assert.equal(part1("test-input-03.txt"), 1);
  assert.equal(part1("test-input-04.txt"), 1);
  assert.equal(part1("test-input-05.txt"), 2);
  assert.equal(part1("test-input-06.txt"), 2);
  assert.equal(part1("test-input-07.txt"), 2);
  assert.equal(part1("test-input-08.txt"), 2);
  assert.equal(part1("test-input-09.txt"), 5);
  assert.equal(part1("test-input-10.txt"), 30);
  assert.equal(part1("input.txt"), 366);
  // assert.equal(part2("test-input.txt"), 0);
  // assert.equal(part2("input.txt"), 0);
}
