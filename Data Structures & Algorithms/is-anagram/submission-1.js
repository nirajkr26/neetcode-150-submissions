class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

        const mp1 = {};
        const mp2 = {};

        for(let i = 0; i < s.length; i++){
            mp1[s[i]] = (mp1[s[i]] || 0) + 1;
            mp2[t[i]] = (mp2[t[i]] || 0) + 1;
        }

        for(const key in mp1){
            if(mp1[key] !== mp2[key]) return false;
        }
        return true;
    }
}
