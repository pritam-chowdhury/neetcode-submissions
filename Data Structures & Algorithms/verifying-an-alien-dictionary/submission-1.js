class Solution {
    /**
     * @param {string[]} words
     * @param {string} order
     * @return {boolean}
     */
    isAlienSorted(words, order) {
        let wordMap = {};
        for(let i=0;i<order.length;i++){
            wordMap[order[i]] = i;
        } 
        for(let i=0;i<words.length-1;i++){
            const w1 =  words[i];
            const w2 = words[i+1];
            let c = 0;
            while(c<w1.length && c<w2.length){
                if(wordMap[w1[c]]>wordMap[w2[c]]){
                    return false;
                }if(wordMap[w1[c]]<wordMap[w2[c]]){
                    break;
                }
                c++;
            }
            if (c === w2.length && w1.length > w2.length) return false;
        }
        return true;
       
    }
}
