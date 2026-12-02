class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
       let row = grid.length;
  let col = grid[0].length;
  let rottenfruits = [];
  let freshFruit = 0;
  let timer = 0;
  for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
      if (grid[i][j] == '1') {
        freshFruit++;
      }
      if (grid[i][j] == '2') {
        rottenfruits.push([i, j])
      }
    }
  }
  while (rottenfruits.length && freshFruit>0) {
    debugger;
    const size = rottenfruits.length;
    for (let l = 0; l < size; l++) {
      let [i, j] = rottenfruits.shift();
      rott(i - 1, j);
      rott(i, j + 1);
      rott(i + 1, j);
      rott(i, j - 1);
    }
    timer++;
  }

  function rott(i, j) {
    if (i < 0 || i + 1 > row) return;
    if (j < 0 || j + 1 > col) return;
    if (grid[i][j] == '1') {
      grid[i][j] = '2';
      rottenfruits.push([i, j])
      freshFruit--;
    }
  }
  return freshFruit <= 0 ? timer : -1;
    }
}
