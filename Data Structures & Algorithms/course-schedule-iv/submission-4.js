class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @param {number[][]} queries
     * @return {boolean[]}
     */
    // checkIfPrerequisite(numCourses, prerequisites, queries) {
    //     let preRqMap = {};
    //     let visited =  new Set();
    //     let answers = [];
    //     for(let i=0;i<prerequisites.length;i++){
    //         const pr = prerequisites[i];
    //         if(!preRqMap[pr[0]]) preRqMap[pr[0]] = [];
    //         preRqMap[pr[0]].push(pr[1]);
    //     }
    //     function dfs(course,pr){
    //         if(visited.has(course)) return false;
    //         let req = preRqMap[course];
    //         if(course == pr) return true;
    //         if(!req || req.length ==0) return false;
    //         visited.add(course);
    //         for(let r=0;r<req.length;r++){
    //             visited.clear();
    //             if (dfs(req[r], pr)) return true;
    //         }
    //         return false;
    //     }
    //     for(let i=0;i<queries.length;i++){
    //         answers[i] = dfs(queries[i][0], queries[i][1]);
    //     }
    // return answers;
    // }

    checkIfPrerequisite(numCourses, prerequisites, queries) {
    // 1. Build map: course → courses it unlocks
    const preRqMap = {};
    for (const [a, b] of prerequisites) {
        if (!preRqMap[a]) preRqMap[a] = [];
        preRqMap[a].push(b);
    }

    // 2. For every course, collect everything reachable from it (once)
    const reachable = [];
    for (let c = 0; c < numCourses; c++) {
        const seen = new Set();          // fresh per course; doubles as visited
        function dfs(course) {
            const next = preRqMap[course] || [];
            for (const n of next) {
                if (!seen.has(n)) {
                    seen.add(n);
                    dfs(n);
                }
            }
        }
        dfs(c);
        reachable[c] = seen;
    }

    // 3. Each query is now an O(1) lookup
    return queries.map(([u, v]) => reachable[u].has(v));
}
}
