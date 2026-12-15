/*
 * @lc app=leetcode id=127 lang=typescript
 *
 * [127] Word Ladder
 *
 * https://leetcode.com/problems/word-ladder/description/
 *
 * algorithms
 * Hard (47.00%)
 * Likes:    13844
 * Dislikes: 1977
 * Total Accepted:    1.8M
 * Total Submissions: 3.8M
 * Testcase Example:  '"hit"\n"cog"\n["hot","dot","dog","lot","log","cog"]'
 *
 * A transformation sequence from word beginWord to word endWord using a
 * dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... ->
 * sk such that:
 * 
 * 
 * Every adjacent pair of words differs by a single letter.
 * Every si for 1 <= i <= k is in wordList. Note that beginWord does not need
 * to be in wordList.
 * sk == endWord
 * 
 * 
 * Given two words, beginWord and endWord, and a dictionary wordList, return
 * the number of words in the shortest transformation sequence from beginWord
 * to endWord, or 0 if no such sequence exists.
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: beginWord = "hit", endWord = "cog", wordList =
 * ["hot","dot","dog","lot","log","cog"]
 * Output: 5
 * Explanation: One shortest transformation sequence is "hit" -> "hot" -> "dot"
 * -> "dog" -> cog", which is 5 words long.
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: beginWord = "hit", endWord = "cog", wordList =
 * ["hot","dot","dog","lot","log"]
 * Output: 0
 * Explanation: The endWord "cog" is not in wordList, therefore there is no
 * valid transformation sequence.
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * 1 <= beginWord.length <= 10
 * endWord.length == beginWord.length
 * 1 <= wordList.length <= 5000
 * wordList[i].length == beginWord.length
 * beginWord, endWord, and wordList[i] consist of lowercase English
 * letters.
 * beginWord != endWord
 * All the words in wordList are unique.
 * 
 * 
 */

// @lc code=start
function ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
    const n = beginWord.length;
    const graph = new Map<string, string[]>();

    for(const word1 of [beginWord, ...wordList]){ 
        graph.set(word1, []);
        // compare each word with all other words
        for(const word2 of wordList){ 
            if(word2 === word1) continue;
            // to track the number of different characters
            let difference = 0;
            for(let i=0; i<n; i++){
                if(word1[i] !== word2[i]) difference++;
            }
            // add as a neighbor if they differ by atmost 1 char
            if(difference <= 1) graph.get(word1)?.push(word2);
        }
    }
    
    const bfs = (): number => {
        const visited = new Set<string>();
        let queue: string[] = [beginWord];
        let steps = 1;
        visited.add(beginWord);

        while(queue.length){
            const nextQueue: string[] = [];
            steps++;
            for(const q of queue){
                const neighbors = graph.get(q)!;
                for(const next of neighbors){
                    if(next === endWord) return steps;
                    if(visited.has(next)) continue;
                    else{
                        nextQueue.push(next);
                        visited.add(next);
                    }
                }
                queue = nextQueue;
            }
        }
        return 0;
    }
    return bfs();
};
/*
n - number of words, m - length of words

Time:
Traversing outer word - n
Traversing inner word - n
Traversing to compare each letter - m
so, For creating graph - n * (n*m) - O(n^2m) - since m is 10 so, O(n^2)
BFS is O(v+e), here vertices is n and edges can be n*(n-1) so, O(n^2)
Overall - O(n^2)

Space:
To store Graph - v + e, here v=n, e=n*(n-1)
visited set - n
queue - cannot exceed maximum outdegree , roughly n
Overall - O(v+e)
*/

// @lc code=end

/*
function ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
    const wordSet = new Set<string>(wordList);
    if(!wordSet.has(endWord)) return 0;
    return bfs();

    function bfs(): number {
        let level = 1;
        let queue = [beginWord];
        while(queue.length){
            const nextQueue = [];
            for(const word of queue){
                if(word === endWord) return level;
                for(const w of findAdjacent(word)){
                    nextQueue.push(w);
                    wordSet.delete(w);
                }
            }
            queue = nextQueue;
            level++;
        }
        return 0;
    }

    function findAdjacent(word: string): string[] {
        const adjacent = [];
        for(let i=0; i<word.length; i++){
            for(let j=97; j<=122; j++){
                const char = String.fromCharCode(j);
                const newWord = word.slice(0, i) + char + word.slice(i+1);
                if(wordSet.has(newWord) && newWord!==word) adjacent.push(newWord);
            }
        }
        return adjacent;
    }
};
n - number of words
m - length of words
time - O(m^2 * n)
space - O(m * n)
*/

