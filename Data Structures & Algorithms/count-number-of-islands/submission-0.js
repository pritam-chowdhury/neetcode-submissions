class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let row = grid.length;
        let col = grid[0].length;
        let visited = new Set();
        let count = 0;
        function dfs(i,j){
            if(i<0 || i>= row) return;
             if(j<0 || j>= col) return;
             if(grid[i][j] == '0') return;
             if(visited.has(`${i},${j}`)) return;
            visited.add(`${i},${j}`);
            dfs(i-1,j);
            dfs(i,j+1);
            dfs(i+1,j);
            dfs(i,j-1);
        }
        for(let i=0;i<row;i++){
            for(let j=0;j<col;j++){
                if(!visited.has(`${i},${j}`) && grid[i][j] == '1'){
                    dfs(i,j);
                    count ++;
                }
            }
        }
        return count;
    }
    
}

