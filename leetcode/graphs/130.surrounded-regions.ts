/*
 * @lc app=leetcode id=130 lang=typescript
 *
 * [130] Surrounded Regions
 *
 * https://leetcode.com/problems/surrounded-regions/description/
 *
 * algorithms
 * Medium (46.71%)
 * Likes:    10251
 * Dislikes: 2267
 * Total Accepted:    1.3M
 * Total Submissions: 2.9M
 * Testcase Example:  '[["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]'
 *
 * You are given an m x n matrix board containing letters 'X' and 'O', capture
 * regions that are surrounded:
 * 
 * 
 * Connect: A cell is connected to adjacent cells horizontally or
 * vertically.
 * Region: To form a region connect every 'O' cell.
 * Surround: A region is surrounded if none of the 'O' cells in that region are
 * on the edge of the board. Such regions are completely enclosed by 'X'
 * cells.
 * 
 * 
 * To capture a surrounded region, replace all 'O's with 'X's in-place within
 * the original board. You do not need to return anything.
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: board =
 * [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]
 * 
 * Output:
 * [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]
 * 
 * Explanation:
 * 
 * In the above diagram, the bottom region is not captured because it is on the
 * edge of the board and cannot be surrounded.
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: board = [["X"]]
 * 
 * Output: [["X"]]
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * m == board.length
 * n == board[i].length
 * 1 <= m, n <= 200
 * board[i][j] is 'X' or 'O'.
 * 
 * 
 */

// @lc code=start
/**
 Do not return anything, modify board in-place instead.
 */
function solve(board: string[][]): void {
    const ROWS = board.length;
    const COLS = board[0].length;
    const visited = new Set<number>();

    for(let i=1; i<ROWS-1; i++){
        for(let j=1; j<COLS-1; j++){
            if(board[i][j]==='O' && !visited.has((i*COLS) + j))
                surround((i*COLS) + j);
        }
    }

    function surround(k: number) {
        const queue = new Set<number>();
        queue.add(k);
        for(const key of queue){
            const R = Math.floor(key/COLS);
            const C = key%COLS;
            for(const [dr, dc] of [[-1,0], [0,-1], [1,0], [0,1]]){
                const row = R + dr;
                const col = C + dc;
                if(row<0 || col<0 || row>=ROWS || col>=COLS) continue;
                else if(board[row][col] === 'X') continue;
                else if(queue.has((row*COLS) + col)) continue;
                else if(visited.has((row*COLS) + col)) return; // connected to an edge 'O'
                else if(row===0 || col===0 || row===ROWS-1 || col===COLS-1) return;
                else{
                    visited.add((row*COLS) + col);
                    queue.add((row*COLS) + col);
                }
            }
        }
        for(const key of queue){
            const row = Math.floor(key/COLS);
            const col = key%COLS;
            board[row][col] = 'X';
            visited.delete(key);
        }
    }
};
// @lc code=end

