class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        let pmap = {};
        let visited = new Set();
        const path = new Set();
        for (let i = 0; i < prerequisites.length; i++) {
            if (!pmap[prerequisites[i][0]]) pmap[prerequisites[i][0]] = [];
            pmap[prerequisites[i][0]].push(prerequisites[i][1]);
        }

        function dfs(course) {
            if (visited.has(course)) return false;
            const req = pmap[course];
            if (!req || req.length == 0) {
              path.add(course);
              return true
            }
            visited.add(course);
            for (let j = 0; j < req.length; j++) {
                if (!dfs(req[j])) return false;
            }
            visited.delete(course);
            pmap[course] = [];
            path.add(course);
            return true;
        }
        for (let i = 0; i < numCourses; i++) {
            if (!dfs(i)) return [];
            
        }
        return [...path];
    }
}
