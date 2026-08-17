class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false
        }

        const sSort = s.split('').sort().join('')
        const tSort = t.split('').sort().join('')
        let left: number = 0

        while (left <= sSort.length) {
            if (sSort[left] === tSort[left]) {
                left++
            } else {
                return false
            }
        }

        return true
    }
}
