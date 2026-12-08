class Solution {
    /**
     * @param {number} n
     * @param {number[][]} trust
     * @return {number}
     */
    findJudge(n, trust) {
        const pMap = {};
        for (let i = 1; i <= n; i++) {
            // fix 1: include person n
            pMap[i] = [];
        }
        for (const [a, b] of trust) {
            pMap[a].push(b);
        }

        // People who trust nobody
        const candidates = [];
        for (let p = 1; p <= n; p++) {
            if (pMap[p].length === 0) candidates.push(p); // fix 2: check length
        }
        if (candidates.length !== 1) return -1; // fix 6: exactly one

        const judge = candidates[0];
        for (let p = 1; p <= n; p++) {
            if (p === judge) continue;
            if (!pMap[p].includes(judge)) return -1; // fix 4: check p's LIST
        }
        return judge; // fix 5: actually return
    }
}
