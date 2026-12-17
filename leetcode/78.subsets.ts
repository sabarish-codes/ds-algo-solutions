/*
 * @lc app=leetcode id=78 lang=typescript
 *
 * [78] Subsets
 *
 * https://leetcode.com/problems/subsets/description/
 *
 * algorithms
 * Medium (83.04%)
 * Likes:    19719
 * Dislikes: 363
 * Total Accepted:    3.4M
 * Total Submissions: 4.1M
 * Testcase Example:  '[1,2,3]'
 *
 * Given an integer array nums of unique elements, return all possible subsets
 * (the power set).
 * 
 * The solution set must not contain duplicate subsets. Return the solution in
 * any order.
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: nums = [1,2,3]
 * Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: nums = [0]
 * Output: [[],[0]]
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * 1 <= nums.length <= 10
 * -10 <= nums[i] <= 10
 * All the numbers of nums are unique.
 * 
 * 
 */

// @lc code=start
function subsets(nums: number[]): number[][] {
    const subsets: number[][] = [];
    const set: number[] = [];

    const backtrack = (idx: number): void => {
        if(idx === nums.length){
            subsets.push([...set]);
            return;
        }
        backtrack(idx+1);
        set.push(nums[idx]);
        backtrack(idx+1);
        set.pop();
    }
    
    backtrack(0);
    return subsets;
};
// @lc code=end

/*
Time:
Time complexity = Total recursive calls * Operation per call
Total recursive calls  - 2^(n+1)-2 , roughly O(2^n)
Operation per call:
    internal nodes - O(1)
    leaf nodes - O(n)
So, for internal nodes - O(1) * (2^n)-1 calls = O(2^n)
    for leaf nodes - O(n) * 2^n calls = O(n*2^n)
    total = O(2^n) + O(n*2^n)
Overall = O(n*2^n)

Space:
Space complexity = Maximum simultaneously occupied memory / maximum calls alive at a time
Recursion stack - n+1, O(n)
Set parameter - O(n)
Subsets output - 2^n * approx n = O(n*2^n)
So, O(n) + O(n) + O(n*2^n)
Overall = O(n*2^n)
*/

