class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const edgeMap = {};
        let visited;

        function dfs(node, target) {
            if (node === target) return true; // reached it
            if (visited.has(node)) return false; // already explored
            visited.add(node);
            for (const nb of edgeMap[node] || []) {
                // no neighbours → loop skips → false
                if (dfs(nb, target)) return true; // one path is enough
            }
            return false;
        }

        for (const [a, b] of edges) {
            visited = new Set(); // fresh for EVERY check
            if (dfs(a, b)) return [a, b]; // already connected → this edge closes the cycle

            if (!edgeMap[a]) edgeMap[a] = [];
            if (!edgeMap[b]) edgeMap[b] = [];
            edgeMap[a].push(b);
            edgeMap[b].push(a);
        }
        return [];
    }
}
