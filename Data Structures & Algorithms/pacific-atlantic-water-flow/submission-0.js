class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const rows = heights.length;
        const cols = heights[0].length;
        const pacific = new Set();
        const atlantic = new Set();

        function dfs(r, c, visited, prevHeight) {
            if (r < 0 || c < 0 || r >= rows || c >= cols) return; // out of bounds
            const key = r * cols + c;
            if (visited.has(key)) return; // already reached
            if (heights[r][c] < prevHeight) return; // can't climb DOWN in reverse

            visited.add(key);
            const h = heights[r][c];
            dfs(r + 1, c, visited, h);
            dfs(r - 1, c, visited, h);
            dfs(r, c + 1, visited, h);
            dfs(r, c - 1, visited, h);
        }

        // Start from every border cell touching each ocean
        for (let c = 0; c < cols; c++) {
            dfs(0, c, pacific, -Infinity); // top row    → Pacific
            dfs(rows - 1, c, atlantic, -Infinity); // bottom row → Atlantic
        }
        for (let r = 0; r < rows; r++) {
            dfs(r, 0, pacific, -Infinity); // left col   → Pacific
            dfs(r, cols - 1, atlantic, -Infinity); // right col  → Atlantic
        }

        // Cells reachable from both oceans
        const result = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const key = r * cols + c;
                if (pacific.has(key) && atlantic.has(key)) result.push([r, c]);
            }
        }
        return result;
    }
}
