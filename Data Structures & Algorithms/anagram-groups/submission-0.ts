class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map();
        
        for (let i = 0; i < strs.length; i++) {
            const strArr = strs[i].split('').sort().join('')
            
            if (!map.has(strArr)) {
                map.set(strArr, [])
            }

            map.get(strArr)!.push(strs[i])
        }

        return Array.from(map.values())
    }
}
