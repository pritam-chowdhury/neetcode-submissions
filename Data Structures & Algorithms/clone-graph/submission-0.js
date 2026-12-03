/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        if (!node) return null;
        const clonedMap = {}; // val → clone, fresh for each call

        function dfs(curr) {
            // Base case: already cloned → reuse it (also prevents infinite loops)
            if (clonedMap[curr.val]) return clonedMap[curr.val];

            // Create the clone with EMPTY neighbours, and register it BEFORE recursing
            const copy = new Node(curr.val, []);
            clonedMap[curr.val] = copy;

            // Clone each neighbour (or reuse it) and attach that clone
            for (const nb of curr.neighbors) {
                copy.neighbors.push(dfs(nb));
            }

            return copy;
        }

        return dfs(node);
    }
}
