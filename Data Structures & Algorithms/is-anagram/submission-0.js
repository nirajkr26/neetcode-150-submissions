class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let m = s.length;
        let n = t.length;
        if(m !== n) return false;
        let a = s.split('').sort().join();
        let b = t.split('').sort().join();
        return a == b;
    }
}
