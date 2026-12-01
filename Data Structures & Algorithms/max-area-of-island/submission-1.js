class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
         let row = grid.length;
        let col = grid[0].length;
        let visited = new Set();
        let result = -Infinity;
        let counter = 0;
        function dfs(i,j){
            if(i<0 || i>= row) return;
             if(j<0 || j>= col) return;
             if(grid[i][j] == '0') return;
             if(visited.has(`${i},${j}`)) return;
            visited.add(`${i},${j}`);
            counter++;
            dfs(i-1,j);
            dfs(i,j+1);
            dfs(i+1,j);
            dfs(i,j-1);
        }
        for(let i=0;i<row;i++){
            for(let j=0;j<col;j++){
                if(!visited.has(`${i},${j}`) && grid[i][j] == '1'){
                    counter = 0;
                    dfs(i,j);
                    result = Math.max(counter,result);
                }
            }
        }
        return result === -Infinity ? 0 : result;
    }
}
