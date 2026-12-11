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
    const notSurrounded: number[] = [];

    function mark(r: number, c: number) {
        if(r<0 || c<0 || r>=ROWS || c>=COLS || board[r][c]!=='O') return;
        board[r][c] = '#';
        notSurrounded.push((r*COLS) + c);
    }

    for(let i=0; i<ROWS; i++){
        mark(i, 0); mark(i, COLS-1);
    }
    for(let j=0; j<COLS; j++){
        mark(0, j); mark(ROWS-1, j);
    }

    while(notSurrounded.length){
        const key = notSurrounded.pop()!;
        const row = Math.floor(key/COLS);
        const col = key%COLS;
        mark(row-1, col); mark(row, col-1); mark(row+1, col); mark(row, col+1);
    }

    for(let i=0; i<ROWS; i++){
        for(let j=0; j<COLS; j++){
            if(board[i][j] === '#') board[i][j] = 'O';
            else if(board[i][j] === 'O') board[i][j] = 'X';
        }
    }
};
// @lc code=end

