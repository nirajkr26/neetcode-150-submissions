class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const mp = {};
        for(let s of strs){
            const sorted = s.split('').sort().join('');
            if(!mp[sorted]) mp[sorted] = [];
            mp[sorted].push(s)
        }
        return Object.values(mp);
    }
}
