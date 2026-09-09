class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
     let map = {}
      strs.forEach((item)=>{
       const sorted = item.split("").sort().join("");
        if(map[sorted] == undefined){
            map[sorted] = [item];
        }
        else{
             map[sorted].push(item);
        }
      })
      return Object.values(map);
    }
    
}
