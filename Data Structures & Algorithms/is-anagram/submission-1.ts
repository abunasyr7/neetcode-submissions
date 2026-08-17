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

        const map = new Map()

        for (const ch of s) {
            map.set(ch, (map.get(ch) ?? 0) + 1)
        }

        for (const ch of t) {
            const c = map.get(ch)
            if (!c) return false
            map.set(ch, (c - 1))
        }

        return true
    }
}
