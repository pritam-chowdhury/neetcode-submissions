class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
canFinish(numCourses, prerequisites) {
    const preRqMap = {};
    const visited = new Set();          // courses on the CURRENT path

    for (const [course, pre] of prerequisites) {
        if (!preRqMap[course]) preRqMap[course] = [];
        preRqMap[course].push(pre);
    }

    function dfs(val) {
        if (visited.has(val)) return false;                 // cycle
        const preReq = preRqMap[val];
        if (!preReq || preReq.length === 0) return true;    // fix 3: leaf OR already proven

        visited.add(val);
        for (let i = 0; i < preReq.length; i++) {
            if (!dfs(preReq[i])) return false;              // fix 1: call with ( )
        }
        visited.delete(val);
        preRqMap[val] = [];                                 // fix 2: update the map
        return true;
    }

    for (let i = 0; i < numCourses; i++) {
        if (!dfs(i)) return false;
    }
    return true;
}
}
