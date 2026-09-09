class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let numset = new Set();
        let maxCounts = 0;
        for(let i=0;i<nums.length;i++){
            numset.add(nums[i]);
        }
        for(let i=0;i<nums.length;i++){
            let count = 0;
            if(!numset.has(nums[i]-1)){
                let current = nums[i];
                while(numset.has(current)){
                    current++;
                    count++;
                }
                maxCounts = Math.max(count,maxCounts)
            }
        }
        return maxCounts;
    }
    
}
