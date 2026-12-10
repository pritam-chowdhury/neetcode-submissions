class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        let row = board.length;
        let col = board[0].length;
        function dfs(r, c) {
            if (r < 0 || c < 0 || r >= row || c >= col) return;
            if (board[r][c] !== "O") return;
            if ((board[r][c] = "0")) {
                board[r][c] = "T";
            }
            dfs(r - 1, c);
            dfs(r, c + 1);
            dfs(r + 1, c);
            dfs(r, c - 1);
        }

        for (let i = 0; i < col; i++) {
            if (board[0][i] == "O") {
                dfs(0, i);
            }
            if (board[row - 1][i] == "O") {
                dfs(row - 1, i);
            }
        }

        for (let i = 0; i < row; i++) {
            if (board[i][0] == "O") {
                dfs(i, 0);
            }
            if (board[i][col - 1] == "O") {
                dfs(i, col - 1);
            }
        }

        for (let r = 0; r < row; r++) {
            for (let c = 0; c < col; c++) {
                if (board[r][c] === "O")
                    board[r][c] = "X"; // surrounded → capture
                else if (board[r][c] === "T") board[r][c] = "O"; // safe → restore
            }
        }
    }
}
