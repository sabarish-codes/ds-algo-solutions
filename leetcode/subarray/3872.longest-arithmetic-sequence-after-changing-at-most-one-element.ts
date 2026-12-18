/*
 * @lc app=leetcode id=3872 lang=typescript
 *
 * [3872] Longest Arithmetic Sequence After Changing At Most One Element
 *
 * https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/
 *
 * algorithms
 * Medium (21.91%)
 * Likes:    342
 * Dislikes: 52
 * Total Accepted:    69.5K
 * Total Submissions: 140.3K
 * Testcase Example:  '[9,7,5,10,1]'
 *
 * You are given an integer array nums.
 * 
 * A subarray is arithmetic if the difference between consecutive elements in
 * the subarray is constant.
 * 
 * You can replace at most one element in nums with any integer. Then, you
 * select an arithmetic subarray from nums.
 * 
 * Return an integer denoting the maximum length of the arithmetic subarray you
 * can select.
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: nums = [9,7,5,10,1]
 * 
 * Output: 5
 * 
 * Explanation:
 * 
 * 
 * Replace nums[3] = 10 with 3. The array becomes [9, 7, 5, 3, 1].
 * Select the subarray [9, 7, 5, 3, 1], which is arithmetic because consecutive
 * elements have a common difference of -2.
 * 
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: nums = [1,2,6,7]
 * 
 * Output: 3
 * 
 * Explanation:
 * 
 * 
 * Replace nums[0] = 1 with -2. The array becomes [-2, 2, 6, 7].
 * Select the subarray [-2, 2, 6, 7], which is arithmetic because consecutive
 * elements have a common difference of 4.
 * 
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * 4 <= nums.length <= 10^5
 * 1 <= nums[i] <= 10^5
 * 
 * 
 */

// @lc code=start
function longestArithmetic(nums: number[]): number {
    const n = nums.length;
    const prefix = Array.from({length: n}, () => [] as number[]);
    const suffix = Array.from({length: n}, () => [] as number[]);
    prefix[0] = [0, 0];
    suffix[n-1] = [0, 0];
    // pre computing the prefix array , tells [diff, count] from before upto current
    for(let i=1; i<n; i++){
        const diff = nums[i] - nums[i-1];
        const count = diff===prefix[i-1][0] ? prefix[i-1][1]+1 : 1;
        prefix[i] = [diff, count];
    }
    // pre computing the suffix array, tells [diff, count] from current to after
    for(let i=n-2; i>=0; i--){
        const diff = nums[i+1] - nums[i];
        const count = diff===suffix[i+1][0] ? suffix[i+1][1]+1 : 1;
        suffix[i] = [diff, count];
    }
    let longest = 0;
    for(let i=1; i<n-1; i++){
        const [preDiff, preCount] = prefix[i];
        const [sufDiff, sufCount] = suffix[i];
        let count;
        if(preDiff === sufDiff){
            count = preCount + sufCount;
            longest = Math.max(longest, count);
            continue;
        }
        // Modify either left or ride side and take the longest
        const leftModifiedCount = modifyLeft(i) + sufCount;
        const rightModifiedCount = modifyRight(i) + preCount;
        count = Math.max(leftModifiedCount, rightModifiedCount);
        longest = Math.max(longest, count);
    }
    return longest+1;

    // modifying right element, update the suffix[] of modified element and current element
    function modifyRight(i: number): number {
        if(i === n-2) return suffix[i][1]
        const expectedDiff = prefix[i][0];
        // modified value of i+1
        const nextElement = expectedDiff + nums[i];
        // update the suffix of i+1, since it is modified
        const nextElementDiff = nums[i+2] - nextElement;
        const nextElementCount = nextElementDiff===suffix[i+2][0] ? suffix[i+2][1]+1 : 1;
        // update the suffix of i, since i+1 has been modified
        const newCurrDiff = nextElement - nums[i];
        const newCurrCount = newCurrDiff===nextElementDiff ? nextElementCount+1 : 1;
        return newCurrCount;
    }

    //modifying left element, update the prefix[] of modified element and current element
    function modifyLeft(i: number): number {
        if(i === 1) return prefix[i][1];
        const expectedDiff = suffix[i][0];
        // modified value of i-1
        const prevElement = nums[i] - expectedDiff;
        // update the prefix of i-1, since it is modified
        const prevElementDiff = prevElement - nums[i-2];
        const prevElementCount = prevElementDiff===prefix[i-2][0] ? prefix[i-2][1]+1 : 1;
        // update the prefix of i, since i-1 is modified
        const newCurrDiff = nums[i] - prevElement;
        const newCurrCount = newCurrDiff===prevElementDiff ? prevElementCount+1 : 1;
        return newCurrCount;
    }
};
/*
time - O(n)
space - O(n)
*/
// @lc code=end

