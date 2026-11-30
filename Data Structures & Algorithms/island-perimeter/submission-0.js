class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    islandPerimeter(grid) {
        let perimeter = 0;
        let row = grid.length;
        let col = grid[0].length;
        for (let k = 0; k <= row - 1; k++) {
            for (let j = 0; j <= col - 1; j++) {
                if (grid[k][j] == 1) {
                    if (k - 1 < 0 || grid[k - 1][j] == 0) {
                        perimeter++;
                    }
                    if (j - 1 < 0 || grid[k][j - 1] == 0) {
                        perimeter++;
                    }
                    if (j + 1 >= col || grid[k][j + 1] == 0) {
                        perimeter++;
                    }
                    if (k + 1 >= row || grid[k + 1][j] == 0) {
                        perimeter++;
                    }
                }
            }
        }
        return perimeter;
    }
}
