import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPromotion, cells } from '../web/js/promote.js';

const FEN = '1n5k/P7/8/8/8/8/p7/1N5K w - - 0 1';

test('only a legal pawn move to the last rank asks for a piece', () => {
  assert.equal(isPromotion(FEN, 'a7', 'a8'), true);
  assert.equal(isPromotion(FEN, 'a7', 'b8'), true);
  assert.equal(isPromotion(FEN, 'a2', 'a1'), false);      // not Black's turn
  assert.equal(isPromotion(FEN.replace(' w ', ' b '), 'a2', 'b1'), true);
  assert.equal(isPromotion(FEN, 'h1', 'h2'), false);
  assert.equal(isPromotion(FEN, 'a7', 'c8'), false);
});

test('the pieces run from the pawn\'s square into the board, whichever side is below', () => {
  assert.deepEqual(cells('a8', 'white').map(c => [c.col, c.row]), [[0, 0], [0, 1], [0, 2], [0, 3]]);
  assert.deepEqual(cells('a8', 'black').map(c => [c.col, c.row]), [[7, 7], [7, 6], [7, 5], [7, 4]]);
  assert.deepEqual(cells('h1', 'white').map(c => [c.col, c.row]), [[7, 7], [7, 6], [7, 5], [7, 4]]);
});
