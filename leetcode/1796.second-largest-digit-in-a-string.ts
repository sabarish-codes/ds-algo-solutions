/*
 * @lc app=leetcode id=1796 lang=typescript
 *
 * [1796] Second Largest Digit in a String
 *
 * https://leetcode.com/problems/second-largest-digit-in-a-string/description/
 *
 * algorithms
 * Easy (55.67%)
 * Likes:    748
 * Dislikes: 143
 * Total Accepted:    173.2K
 * Total Submissions: 289.9K
 * Testcase Example:  '"dfa12321afd"'
 *
 * Given an alphanumeric string s, return the second largest numerical digit
 * that appears in s, or -1 if it does not exist.
 * 
 * An alphanumeric string is a string consisting of lowercase English letters
 * and digits.
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: s = "dfa12321afd"
 * Output: 2
 * Explanation: The digits that appear in s are [1, 2, 3]. The second largest
 * digit is 2.
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: s = "abc1111"
 * Output: -1
 * Explanation: The digits that appear in s are [1]. There is no second largest
 * digit. 
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * 1 <= s.length <= 500
 * s consists of only lowercase English letters and digits.
 * 
 * 
 */

// @lc code=start
function secondHighest(s: string): number {
    const digits = new Array<boolean>(10).fill(false);
    for(const char of s){
        if(char>='0' && char<='9') digits[char.charCodeAt(0)-48] = true;
    }
    let firstLargest = false;
    for(let i=9; i>=0; i--){
        if(digits[i] && firstLargest) return i;
        else if(digits[i] && !firstLargest) firstLargest = true; 
    }
    return -1;
};
// @lc code=end

