/*
 * @lc app=leetcode id=3894 lang=typescript
 *
 * [3894] Traffic Signal Color
 *
 * https://leetcode.com/problems/traffic-signal-color/description/
 *
 * algorithms
 * Easy (83.02%)
 * Likes:    215
 * Dislikes: 59
 * Total Accepted:    156.7K
 * Total Submissions: 178.9K
 * Testcase Example:  '60'
 *
 * You are given an integer timer representing the remaining time (in seconds)
 * on a traffic signal.
 * 
 * The signal follows these rules:
 * 
 * 
 * If timer == 0, the signal is "Green"
 * If timer == 30, the signal is "Orange"
 * If 30 < timer <= 90, the signal is "Red"
 * 
 * 
 * Return the current state of the signal. If none of the above conditions are
 * met, return "Invalid".
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: timer = 60
 * 
 * Output: "Red"
 * 
 * Explanation:
 * 
 * Since timer = 60, and 30 < timer <= 90, the answer is "Red".
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: timer = 5
 * 
 * Output: "Invalid"
 * 
 * Explanation:
 * 
 * Since timer = 5, it does not satisfy any of the given conditions, the answer
 * is "Invalid".
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * 0 <= timer <= 1000
 * 
 * 
 */

// @lc code=start
function trafficSignal(timer: number): string {
    if(timer === 0) return 'Green';
    else if(timer === 30) return 'Orange';
    else if(timer>30 && timer<=90) return 'Red';
    else return 'Invalid';
};
// @lc code=end

