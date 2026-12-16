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

    const wordSet = new Set<string>(wordList);
    if(!wordSet.has(endWord)) return 0;

    const findNeighbors = (word1: string): string[] => {
        const neighbors: string[] = [];
        // instead of comparing word1 with every other word in word list
        // we create every possible combination of letters and check whether the word is in word list
        const aValue = 'a'.charCodeAt(0);
        for(let i=0; i<word1.length; i++){
            for(let j=0; j<26; j++){
                const char = String.fromCharCode(aValue + j);
                const word2 = word1.slice(0, i) + char + word1.slice(i+1);
                if(wordSet.has(word2) && word1!==word2) neighbors.push(word2);
            }
        }
        return neighbors;
    }
    
    const bfs = (): number => {
        let queue: string[] = [beginWord];
        let steps = 1;
        wordSet.delete(beginWord);

        while(queue.length){
            const nextQueue: string[] = [];
            steps++;
            for(const word of queue){
                const neighbors = findNeighbors(word);
                for(const next of neighbors){
                    if(next === endWord) return steps;
                    else{
                        nextQueue.push(next);
                        wordSet.delete(next);
                    }
                }
            }
            queue = nextQueue;
        }
        return 0;
    }

    return bfs();
};
/*
Note:
Instead of searching neighbors for each string (brute force) way, we can generate the possible strings 
and check this can be a neighbor ?
This should be called "GENERATE AND TEST"

Question to ask - "Am I searching through a collection to find something whose possible values I can generate directly?"
Here, list has 5000 words, but a word can have maximum of 260 neighbors alone

n - number of words, m - length of words

Time:
Creating wordSet - n*m
Finding neighbors for 1 word - m * m * 26, so m^2
Finding neighbors for n words - n * m^2
Overall - O(n * m^2)


Space:
For wordSet - n*m
For finding neighbors - Possible neighbors * space for 1 neighbor = (26m) * (m) = m^2
For bfs - queue and neighbors can't take more than n*m
So, (nm) + (m^2) + (nm) = O(nm + m^2)
Overall - O(nm)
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

