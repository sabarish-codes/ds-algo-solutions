/*
 * @lc app=leetcode id=684 lang=typescript
 *
 * [684] Redundant Connection
 *
 * https://leetcode.com/problems/redundant-connection/description/
 *
 * algorithms
 * Medium (68.52%)
 * Likes:    7355
 * Dislikes: 456
 * Total Accepted:    729.8K
 * Total Submissions: 1.1M
 * Testcase Example:  '[[1,2],[1,3],[2,3]]'
 *
 * In this problem, a tree is an undirected graph that is connected and has no
 * cycles.
 * 
 * You are given a graph that started as a tree with n nodes labeled from 1 to
 * n, with one additional edge added. The added edge has two different vertices
 * chosen from 1 to n, and was not an edge that already existed. The graph is
 * represented as an array edges of length n where edges[i] = [ai, bi]
 * indicates that there is an edge between nodes ai and bi in the graph.
 * 
 * Return an edge that can be removed so that the resulting graph is a tree of
 * n nodes. If there are multiple answers, return the answer that occurs last
 * in the input.
 * 
 * 
 * Example 1:
 * 
 * 
 * Input: edges = [[1,2],[1,3],[2,3]]
 * Output: [2,3]
 * 
 * 
 * Example 2:
 * 
 * 
 * Input: edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]
 * Output: [1,4]
 * 
 * 
 * 
 * Constraints:
 * 
 * 
 * n == edges.length
 * 3 <= n <= 1000
 * edges[i].length == 2
 * 1 <= ai < bi <= edges.length
 * ai != bi
 * There are no repeated edges.
 * The given graph is connected.
 * 
 * 
 */

// @lc code=start

function findRedundantConnection(edges: number[][]): number[] {
    const n = edges.length;
    const adj = Array.from({length: n+1}, () => [] as number[]);
    const degree = new Array<number>(n+1).fill(0);
    for(const [u,v] of edges){ 
        adj[u].push(v); 
        adj[v].push(u); 
        degree[u]++;
        degree[v]++;
    }
    let leaves:number[] = [];
    for(let i=1; i<=n; i++){
        if(degree[i] === 1) leaves.push(i);
    }
    const removed = new Set<number>();
    for(const l of leaves){
        removed.add(l);
        for(const neighbor of adj[l]){
            degree[neighbor]--;
            if(degree[neighbor] === 1) leaves.push(neighbor);
        }
    }
    for(let i=n-1; i>=0; i--){
        const [u,v] = edges[i];
        if(!removed.has(u) && !removed.has(v)) return [u,v];
    }
    return [];
};
// time - O(n) here V=E
// space - O(n)


function findRedundantConnectionBruteForce(edges: number[][]): number[] {
    const graph = Array.from({length: edges.length+1}, () => new Set<number>());
    for(const [u,v] of edges){
        graph[u].add(v);
        graph[v].add(u);
    }
    
    const isValid = (graph: Set<number>[]) => {
        const visited = new Array<boolean>(edges.length+1).fill(false);
        let count = 0;
        const hasCycle = (node: number, parent: number): boolean => {
            if(visited[node]) return true;
            visited[node] = true;
            count++;
            for(const next of graph[node]){
                if(next === parent) continue;
                if(hasCycle(next, node)) return true;
            }
            return false;
        }
        return !hasCycle(1, 0) && count===edges.length;
    }

    for(let i=edges.length-1; i>=0; i--){
        const [u,v] = edges[i];
        graph[u].delete(v);
        graph[v].delete(u);
        if(isValid(graph)) return [u,v];
        graph[u].add(v);
        graph[v].add(u);
    }
    return [];
};
// time - O(n^2)
// space - O(n)
// @lc code=end

/*function findRedundantConnection(edges: number[][]): number[] {
    const u = new UnionFind(edges.length);
    for(const [a,b] of edges){
        if(!u.union(a,b)) return [a,b];
    }
    return [];
};

time - O(E alpha(V))
space - O(n)
 Each edge is processed once. Each union or find operation runs in near-constant amortized time due to path compression and union by size. Overall, O(E α(V)) time, where α is the inverse Ackermann function, effectively constant for practical input sizes.


class UnionFind {
    private parent: number[];
    private size: number[];

    constructor(n: number) {
        this.parent = Array.from({length: n+1}, (_, i) => i);
        this.size = Array.from({length: n+1}, () => 1);
    }

    find(i: number): number {
        if(i === this.parent[i]) return i;
        return this.parent[i] = this.find(this.parent[i]);
    }

    union(u: number, v: number): boolean {
        let rootU = this.find(u);
        let rootV = this.find(v);

        if(rootU === rootV) return false;
        if(this.size[rootU] < this.size[rootV]) [rootU, rootV] = [rootV, rootU];

        this.parent[rootV] = rootU;
        this.size[rootU] += this.size[rootV];
        return true;
    }

    isConnected(u: number, v: number): boolean {
        return this.find(u) === this.find(v);
    }
}

*/

