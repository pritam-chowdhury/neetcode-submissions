class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n, edges) {
       let edgeMap = {};
        let visited = new Set();
        for(let i=0;i<edges.length;i++){
            const edge = edges[i];
            if(!edgeMap[edge[0]]) edgeMap[edge[0]] = [];
            if(!edgeMap[edge[1]]) edgeMap[edge[1]] = [];
            edgeMap[edge[0]].push(edge[1]);
            edgeMap[edge[1]].push(edge[0]);
        }
        function dfs(edge,parent){
            if(visited.has(edge)) return false;
            const neighbours = edgeMap[edge] || [];
            visited.add(edge);
            for(let i=0;i<neighbours.length;i++){
                if(neighbours[i] == parent) continue;
                if(visited.has(neighbours[i])) return false;
                if(!dfs(neighbours[i],edge)) return false;
            }
            return true;
        }
        if(!dfs(0,null)) return false;
        return visited.size == n;
    }
}
