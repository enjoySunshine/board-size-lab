const test = require("node:test");
const assert = require("node:assert/strict");
const { transformScale } = require("../index.js");
const { polygon } = require("@turf/helpers");

test("scaling keeps the name and the height factor", () => {
  const board = polygon([[[0, 0, 1], [4, 0, 2], [0, 3, 3], [0, 0, 1]]], { name: "panel" });
  const sized = transformScale(board, 2);
  assert.equal(sized.properties.name, "panel");
  assert.equal(sized.geometry.coordinates[0][0][2], 2);
  assert.equal(typeof sized.geometry.coordinates[0][1][0], "number");
  assert.equal(board.geometry.coordinates[0][0][0], 0);
  assert.equal(board.geometry.coordinates[0][0][2], 1);
});

test("factor one keeps the first corner", () => {
  const board = polygon([[[1, 2], [3, 2], [3, 4], [1, 2]]], { name: "panel" });
  const sized = transformScale(board, 1);
  assert.notEqual(sized, board);
  assert.equal(sized.geometry.coordinates[0][0][0], 1);
  assert.equal(sized.geometry.coordinates[0][0][1], 2);
});
