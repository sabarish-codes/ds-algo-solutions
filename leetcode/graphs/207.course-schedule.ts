/*
 * @lc app=leetcode id=207 lang=typescript
 *
 * [207] Course Schedule
 *
 * https://leetcode.com/problems/course-schedule/description/
 *
 * algorithms
 * Medium (52.62%)
 * Likes:    18495
 * Dislikes: 888
 * Total Accepted:    2.9M
 * Total Submissions: 5.5M
 * Testcase Example:  '2\n[[1,0]]'
 *
 * There are a total of numCourses courses you have to take, labeled from 0 to
 * numCourses - 1. You are given an array prerequisites where prerequisites[i]
 * = [ai, bi] indicates that you must take course bi first if you want to take
 * course ai.
 * 
 * 
 * For example, the pair [0, 1], indicates that to take course 0 you have to
 * first take course 1.
 * 
 * 
 * Return true if you can finish all courses. Otherwise, return false.
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: numCourses = 2, prerequisites = [[1,0]]
 * Output: true
 * Explanation: There are a total of 2 courses to take. 
 * To take course 1 you should have finished course 0. So it is possible.
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
 * Output: false
 * Explanation: There are a total of 2 courses to take. 
 * To take course 1 you should have finished course 0, and to take course 0 you
 * should also have finished course 1. So it is impossible.
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * 1 <= numCourses <= 2000
 * 0 <= prerequisites.length <= 5000
 * prerequisites[i].length == 2
 * 0 <= ai, bi < numCourses
 * All the pairs prerequisites[i] are unique.
 * 
 * 
 */

// @lc code=start
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
    const graph = Array.from({length: numCourses}, () => [] as number[]);
    for(const [course,pre] of prerequisites) graph[course].push(pre);

    const state = new Uint8Array(numCourses); // 0-unvisited 1-visiting 2-visited

    const hasCycle = (node: number): boolean => {
        if(state[node] === 2) return false;
        if(state[node] === 1) return true;
        state[node] = 1;
        for(const next of graph[node]){
            if(hasCycle(next)) return true;
        }
        state[node] = 2;
        return false;
    }

    for(let i=0; i<numCourses; i++){
        if(hasCycle(i)) return false;
    }
    return true;

};
// @lc code=end

/*
time - O(v+e)
space - O(v+e)

Takeaway:
  -> To detect cycle in a graph 3 states are needed for a node
  -> visited, visiting/current path, not visited
*/

