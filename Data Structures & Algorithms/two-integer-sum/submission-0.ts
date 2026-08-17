class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map()

        for (let i = 0; i < nums.length; i++) {
            const t = target - nums[i]
            if (map.has(t)) {
                return [i, map.get(t)]
            } else {
                map.set(nums[i], i)
            }
        }
    }
}
