class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number[]}
     */
    findMinHeightTrees(n, edges) {
        // 1. Adjacency map, both directions
        const edgeMap = {};
        for (const [a, b] of edges) {
            if (!edgeMap[a]) edgeMap[a] = [];
            if (!edgeMap[b]) edgeMap[b] = [];
            edgeMap[a].push(b);
            edgeMap[b].push(a);
        }

        // 2. BFS from one root → height of that rooted tree
        function bfs(root) {
            const q = [root];
            const visited = new Set([root]); // fresh per root
            let levels = 0;

            while (q.length) {
                const size = q.length; // snapshot = this level
                for (let k = 0; k < size; k++) {
                    const curr = q.shift(); // FRONT → real BFS
                    for (const nb of edgeMap[curr] || []) {
                        if (!visited.has(nb)) {
                            visited.add(nb);
                            q.push(nb);
                        }
                    }
                }
                levels++; // once per level
            }
            return levels - 1; // height = edges, not levels
        }

        // 3. Try every node as root, keep the minimum
        let min = Infinity;
        let result = [];
        for (let i = 0; i < n; i++) {
            const height = bfs(i);
            if (height < min) {
                min = height;
                result = [i]; // store the NODE, not the height
            } else if (height === min) {
                // else-if → no duplicate push
                result.push(i);
            }
        }
        return result;
    }
}
