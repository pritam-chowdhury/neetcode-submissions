class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
 topKFrequent(nums, k) {
    let fmap = {};
    let farr = [];
    let rArr = [];
    for(let i=0;i<nums.length;i++){
        fmap[nums[i]] = (fmap[nums[i]] || 0) + 1;
    }
    Object.keys(fmap).forEach((item)=>{
        if(!farr[fmap[item]]){
            farr[fmap[item]] = [];
        }
        farr[fmap[item]].push(item);
    })
    for(let i=farr.length-1;i>=0;i--){
        if(!farr[i]) continue;
        for(let j=0;j<farr[i].length;j++){
             if(rArr.length == k) break;
            rArr.push(farr[i][j])
        }
    }
    return rArr;
}   
}