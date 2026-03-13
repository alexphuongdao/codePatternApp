import { useState } from "react";

const patterns = [
  {
    id: 1,
    name: "Sliding Window",
    freq: "Very High",
    signals: [
      "\"contiguous subarray/substring\"",
      "\"at most K distinct\"",
      "\"longest/shortest with constraint\"",
      "\"window\", \"consecutive\""
    ],
    io: {
      input: "Array or String + constraint (K)",
      output: "Length, count, or the subarray/substring itself"
    },
    core: "Maintain a window [L, R] that expands R greedily, and contracts L only when the constraint is violated. You never backtrack — that's why it's O(n).",
    skeleton: `def solve(arr, k):
    L = 0
    state = {}          # window state (Counter, sum, etc.)
    best = 0
    for R in range(len(arr)):
        # EXPAND: add arr[R] into state
        while CONSTRAINT_BROKEN(state, k):
            # SHRINK: remove arr[L] from state
            L += 1
        best = max(best, R - L + 1)
    return best`,
    twists: [
      { change: "\"exact K distinct\" instead of \"at most K\"", becomes: "atMost(K) − atMost(K−1) trick — still sliding window but composed" },
      { change: "Window is fixed-size instead of variable", becomes: "Fixed window slide — simpler, just move L and R together" },
      { change: "\"minimum window containing all chars\"", becomes: "Shrink-first variant — expand until valid, then shrink to minimize" }
    ],
    problems: ["Longest Substring Without Repeating Chars (LC 3)", "Min Window Substring (LC 76)", "Max Consecutive Ones III (LC 1004)", "Fruits Into Baskets (LC 904)"]
  },
  {
    id: 2,
    name: "Two Pointers",
    freq: "Very High",
    signals: [
      "\"sorted array\"",
      "\"pair/triplet that sums to target\"",
      "\"in-place removal/partitioning\"",
      "\"palindrome check\""
    ],
    io: {
      input: "Sorted array (or string) + target/condition",
      output: "Pair/triplet indices, boolean, or modified array"
    },
    core: "Two pointers converging from ends (or fast/slow) exploit sorted order to eliminate large search spaces — each comparison rules out an entire row/column of the search matrix.",
    skeleton: `def two_sum_sorted(arr, target):
    L, R = 0, len(arr) - 1
    while L < R:
        s = arr[L] + arr[R]
        if s == target:
            return [L, R]
        elif s < target:
            L += 1       # need bigger
        else:
            R -= 1       # need smaller

# FAST/SLOW variant (cycle detection):
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: return True
    return False`,
    twists: [
      { change: "Array is NOT sorted", becomes: "Use a HashSet/HashMap instead — O(n) single pass, NOT two pointers" },
      { change: "\"3Sum\" — find triplets", becomes: "Fix one pointer, two-pointer the rest — O(n²) with sort" },
      { change: "\"find middle of linked list\"", becomes: "Fast/slow pointer variant — same family, different shape" }
    ],
    problems: ["Two Sum II (LC 167)", "3Sum (LC 15)", "Container With Most Water (LC 11)", "Trapping Rain Water (LC 42)"]
  },
  {
    id: 3,
    name: "BFS / DFS (Graphs & Grids)",
    freq: "Very High",
    signals: [
      "\"grid of 0s and 1s\"",
      "\"number of islands/regions\"",
      "\"shortest path (unweighted)\"",
      "\"connected components\"",
      "\"can you reach from A to B\""
    ],
    io: {
      input: "2D grid OR adjacency list + start/end",
      output: "Count of components, shortest distance, boolean reachability, or path"
    },
    core: "BFS = shortest path in unweighted graphs (explore layer by layer). DFS = exhaustive traversal / connected components (go deep, backtrack). The choice between them IS the interview question.",
    skeleton: `# BFS — shortest path / level-order
from collections import deque
def bfs(grid, start):
    q = deque([(*start, 0)])  # (r, c, dist)
    seen = {start}
    while q:
        r, c, d = q.popleft()
        for dr, dc in [(0,1),(0,-1),(1,0),(-1,0)]:
            nr, nc = r+dr, c+dc
            if 0<=nr<R and 0<=nc<C and (nr,nc) not in seen and grid[nr][nc]==1:
                seen.add((nr,nc))
                q.append((nr, nc, d+1))

# DFS — count islands / flood fill
def dfs(grid, r, c):
    if r<0 or r>=R or c<0 or c>=C or grid[r][c]!='1': return
    grid[r][c] = '0'        # mark visited
    for dr, dc in [(0,1),(0,-1),(1,0),(-1,0)]:
        dfs(grid, r+dr, c+dc)`,
    twists: [
      { change: "\"shortest path\" with weighted edges", becomes: "Dijkstra's (heap-based BFS) — NOT regular BFS" },
      { change: "\"all possible paths\" or \"does any path exist with constraint\"", becomes: "DFS + backtracking — explore all, undo choices" },
      { change: "\"minimum moves in state space\" (not a grid)", becomes: "BFS on implicit graph — states are nodes, transitions are edges" }
    ],
    problems: ["Number of Islands (LC 200)", "Rotting Oranges (LC 994)", "Word Ladder (LC 127)", "Clone Graph (LC 133)"]
  },
  {
    id: 4,
    name: "Binary Search",
    freq: "Very High",
    signals: [
      "\"sorted array\"",
      "\"find minimum/maximum that satisfies\"",
      "\"search in rotated\"",
      "\"monotonic condition\"",
      "\"minimize the maximum\" / \"maximize the minimum\""
    ],
    io: {
      input: "Sorted array OR a search space with monotonic property",
      output: "Index, value, or boolean"
    },
    core: "If you can define a condition f(x) that flips from False→True (or True→False) across a range, binary search finds the flip point in O(log n). This works on ANSWER SPACES, not just arrays.",
    skeleton: `# Standard: find leftmost True
def binary_search(lo, hi, condition):
    while lo < hi:
        mid = (lo + hi) // 2
        if condition(mid):
            hi = mid       # mid might be answer, search left
        else:
            lo = mid + 1   # mid too small
    return lo

# "Binary Search on Answer" pattern:
# Q: "What's the minimum capacity to ship in D days?"
def ship_in_days(weights, D):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_ship(weights, D, mid):  # monotonic check
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    twists: [
      { change: "Array is rotated, not purely sorted", becomes: "Modified binary search — compare mid with edges to find which half is sorted" },
      { change: "\"find peak element\"", becomes: "Binary search on slope — compare mid with mid+1" },
      { change: "\"Kth smallest in sorted matrix\"", becomes: "Binary search on VALUE space + count function" }
    ],
    problems: ["Binary Search (LC 704)", "Search in Rotated Array (LC 33)", "Koko Eating Bananas (LC 875)", "Split Array Largest Sum (LC 410)"]
  },
  {
    id: 5,
    name: "Dynamic Programming",
    freq: "Very High",
    signals: [
      "\"count all ways to...\"",
      "\"minimum/maximum cost to reach...\"",
      "\"can you partition into...\"",
      "\"longest increasing/common subsequence\"",
      "\"optimal substructure\" + overlapping subproblems"
    ],
    io: {
      input: "Array, string, or grid + optimization goal",
      output: "Single optimal value (count, min, max) or boolean"
    },
    core: "If the brute-force is \"try all combinations\" and you see the SAME subproblem computed repeatedly, cache it. DP = recursion + memoization (top-down) or iteration + table (bottom-up). The hard part is defining STATE, not the code.",
    skeleton: `# Top-down (safer in interviews — easier to reason about)
from functools import lru_cache

def solve(nums):
    @lru_cache(maxsize=None)
    def dp(i, state):
        if i == len(nums):        # base case
            return BASE_VALUE
        # CHOICE: take or skip (knapsack-style)
        skip = dp(i + 1, state)
        take = dp(i + 1, new_state) + VALUE
        return min(skip, take)     # or max
    return dp(0, initial_state)

# Bottom-up (more efficient, harder to set up)
# dp[i] = best answer using first i items
# dp[i] = min/max(dp[j] + cost) for valid j < i`,
    twists: [
      { change: "\"print the actual path/subset, not just the value\"", becomes: "DP + backtracking reconstruction — store choices, trace back" },
      { change: "\"can you do it in O(n) space?\"", becomes: "Space-optimized DP — only keep prev row (2 arrays or rolling)" },
      { change: "\"subsequence\" → \"subarray\"", becomes: "Kadane's or sliding window — contiguity changes the pattern entirely" }
    ],
    problems: ["Climbing Stairs (LC 70)", "Coin Change (LC 322)", "Longest Common Subsequence (LC 1143)", "Edit Distance (LC 72)", "0/1 Knapsack"]
  },
  {
    id: 6,
    name: "Backtracking",
    freq: "High",
    signals: [
      "\"generate all valid combinations/permutations\"",
      "\"all possible ways\"",
      "\"N-Queens / Sudoku solver\"",
      "\"subset/powerset\"",
      "output is a LIST OF LISTS"
    ],
    io: {
      input: "Choices set + constraints",
      output: "List of all valid configurations (list of lists)"
    },
    core: "Build candidates incrementally, abandon a branch (\"backtrack\") the moment you detect it can't lead to a valid solution. It's DFS on the decision tree with pruning.",
    skeleton: `def solve(nums):
    result = []
    def backtrack(path, choices):
        if IS_COMPLETE(path):
            result.append(path[:])   # COPY!
            return
        for i, choice in enumerate(choices):
            if not IS_VALID(choice): continue  # PRUNE
            path.append(choice)
            backtrack(path, NEXT_CHOICES(i))   # recurse
            path.pop()                          # UNDO
    backtrack([], nums)
    return result`,
    twists: [
      { change: "\"count the number of ways\" (not list them)", becomes: "DP — you don't need to enumerate, just count" },
      { change: "\"combinations with duplicates\"", becomes: "Sort + skip adjacent duplicates in the loop" },
      { change: "Choices are from a grid (\"word search\")", becomes: "Backtracking + visited set on 2D grid" }
    ],
    problems: ["Subsets (LC 78)", "Permutations (LC 46)", "Combination Sum (LC 39)", "Word Search (LC 79)", "N-Queens (LC 51)"]
  },
  {
    id: 7,
    name: "Topological Sort",
    freq: "Medium-High",
    signals: [
      "\"prerequisites / dependencies\"",
      "\"ordering of tasks\"",
      "\"can you finish all courses\"",
      "\"detect cycle in directed graph\"",
      "\"compile order / build order\""
    ],
    io: {
      input: "N nodes + directed edges (pairs [a,b] meaning a→b)",
      output: "Valid ordering (list) or boolean (cycle detection)"
    },
    core: "Repeatedly pick nodes with 0 in-degree (no unresolved dependencies), remove them, and reduce neighbors' in-degrees. If you process all N nodes, no cycle exists. This is BFS on a DAG.",
    skeleton: `from collections import deque, defaultdict
def topo_sort(n, edges):
    graph = defaultdict(list)
    indegree = [0] * n
    for a, b in edges:
        graph[a].append(b)
        indegree[b] += 1
    
    q = deque(i for i in range(n) if indegree[i] == 0)
    order = []
    while q:
        node = q.popleft()
        order.append(node)
        for nei in graph[node]:
            indegree[nei] -= 1
            if indegree[nei] == 0:
                q.append(nei)
    
    return order if len(order) == n else []  # empty = cycle`,
    twists: [
      { change: "\"find if there's a cycle\" (undirected graph)", becomes: "Union-Find or DFS with color states — NOT topo sort" },
      { change: "\"longest path in DAG\"", becomes: "Topo sort + DP relaxation along the order" },
      { change: "\"parallel task scheduling with durations\"", becomes: "Topo sort + critical path calculation" }
    ],
    problems: ["Course Schedule (LC 207)", "Course Schedule II (LC 210)", "Alien Dictionary (LC 269)", "Task Scheduler with deps"]
  },
  {
    id: 8,
    name: "Heap / Priority Queue",
    freq: "High",
    signals: [
      "\"top K\" / \"Kth largest/smallest\"",
      "\"merge K sorted\"",
      "\"median from stream\"",
      "\"schedule by earliest deadline\"",
      "\"continuously pick min/max\""
    ],
    io: {
      input: "Stream of elements OR K sorted lists",
      output: "Kth element, sorted merge, or running statistic"
    },
    core: "A heap gives you the min (or max) in O(1) and insert/remove in O(log n). When you need to repeatedly access the extreme element from a changing collection, that's a heap.",
    skeleton: `import heapq

# Top K — use MIN-heap of size K
def top_k(nums, k):
    heap = []
    for n in nums:
        heapq.heappush(heap, n)
        if len(heap) > k:
            heapq.heappop(heap)    # remove smallest
    return heap                     # K largest remain

# Merge K sorted lists
def merge_k(lists):
    heap = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]
    heapq.heapify(heap)
    result = []
    while heap:
        val, i, j = heapq.heappop(heap)
        result.append(val)
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j+1], i, j+1))
    return result

# Stream median — TWO heaps
# max_heap (left half) | min_heap (right half)`,
    twists: [
      { change: "\"Kth largest\" but array is static", becomes: "Quickselect O(n) average — don't need a heap" },
      { change: "\"sort a nearly sorted (K-sorted) array\"", becomes: "Min-heap of size K — pop oldest, push new" },
      { change: "\"meeting rooms minimum\" / \"interval scheduling\"", becomes: "Sort by start + min-heap of end times" }
    ],
    problems: ["Kth Largest Element (LC 215)", "Merge K Sorted Lists (LC 23)", "Find Median from Data Stream (LC 295)", "Top K Frequent Elements (LC 347)"]
  },
  {
    id: 9,
    name: "Monotonic Stack",
    freq: "Medium-High",
    signals: [
      "\"next greater/smaller element\"",
      "\"largest rectangle in histogram\"",
      "\"stock span\"",
      "\"for each element, find first X to the left/right\"",
      "\"temperatures\" (days until warmer)"
    ],
    io: {
      input: "Array of values",
      output: "Array of same size (next greater, span, area, etc.)"
    },
    core: "Maintain a stack where elements are always in increasing (or decreasing) order. When a new element breaks the monotonicity, pop and resolve — each element is pushed and popped at most once, so it's O(n).",
    skeleton: `def next_greater(nums):
    n = len(nums)
    result = [-1] * n
    stack = []               # stores INDICES
    for i in range(n):
        while stack and nums[stack[-1]] < nums[i]:
            idx = stack.pop()
            result[idx] = nums[i]   # nums[i] is next greater
        stack.append(i)
    return result

# Largest Rectangle in Histogram — same idea:
# Stack maintains increasing heights
# When height decreases, pop and calculate area
# width = i - stack[-1] - 1 (or i if stack empty)`,
    twists: [
      { change: "\"next greater in CIRCULAR array\"", becomes: "Iterate 2*n with modulo — same monotonic stack" },
      { change: "\"trapping rain water\"", becomes: "Can use monotonic stack OR two-pointer — both work" },
      { change: "\"maximum rectangle in binary matrix\"", becomes: "Histogram per row + monotonic stack per row" }
    ],
    problems: ["Daily Temperatures (LC 739)", "Next Greater Element I (LC 496)", "Largest Rectangle in Histogram (LC 84)", "Trapping Rain Water (LC 42)"]
  },
  {
    id: 10,
    name: "Union-Find (DSU)",
    freq: "Medium",
    signals: [
      "\"group/cluster elements by equivalence\"",
      "\"connected components\" (especially dynamic/online)",
      "\"are X and Y in the same group?\"",
      "\"number of provinces/friends circles\"",
      "\"redundant connection\""
    ],
    io: {
      input: "N elements + pairs/edges connecting them",
      output: "Number of groups, whether two are connected, or the redundant edge"
    },
    core: "Two operations: find(x) returns the group leader, union(x,y) merges two groups. With path compression + union by rank, both are nearly O(1) amortized. Use when you need to dynamically merge groups and query membership.",
    skeleton: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.components = n
    
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # path compression
        return self.parent[x]
    
    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py: return False          # already same group
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px               # union by rank
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1
        self.components -= 1
        return True`,
    twists: [
      { change: "\"detect cycle in undirected graph\"", becomes: "Union-Find: if union(u,v) returns False, edge (u,v) is the cycle" },
      { change: "\"connected components\" but on a grid", becomes: "DFS/BFS is simpler — Union-Find is overkill unless edges arrive dynamically" },
      { change: "\"accounts merge\" (group by shared attribute)", becomes: "Union-Find with a mapping layer — index by attribute, not by node" }
    ],
    problems: ["Number of Provinces (LC 547)", "Redundant Connection (LC 684)", "Accounts Merge (LC 721)", "Graph Valid Tree (LC 261)"]
  }
];

const tabStyle = (active) => ({
  padding: "6px 14px",
  fontSize: "12px",
  fontWeight: active ? 700 : 500,
  color: active ? "#0a0a0a" : "#666",
  background: active ? "#fff" : "transparent",
  border: active ? "1px solid #d1d1d1" : "1px solid transparent",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "all 0.15s",
  whiteSpace: "nowrap",
  letterSpacing: "0.01em",
  boxShadow: active ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
});

const freqColor = (f) => {
  if (f === "Very High") return { bg: "#fee2e2", text: "#991b1b", border: "#fca5a5" };
  if (f === "High") return { bg: "#fef3c7", text: "#92400e", border: "#fcd34d" };
  return { bg: "#e0e7ff", text: "#3730a3", border: "#a5b4fc" };
};

export default function PatternTrainer() {
  const [selected, setSelected] = useState(0);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [showTwists, setShowTwists] = useState(false);
  const [showProblems, setShowProblems] = useState(false);
  const [quizMode, setQuizMode] = useState(false);

  const p = patterns[selected];
  const fc = freqColor(p.freq);

  return (
    <div style={{
      fontFamily: "'IBM Plex Mono', 'SF Mono', 'Fira Code', monospace",
      background: "#fafaf9",
      minHeight: "100vh",
      color: "#1a1a1a",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        pre { white-space: pre-wrap; word-break: break-word; }
        ::-webkit-scrollbar { height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #e5e5e5",
        padding: "20px 24px 16px",
        background: "#fff",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
          <div>
            <div style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#999",
              marginBottom: "4px"
            }}>
              FAANG Pattern Recognition System
            </div>
            <div style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#0a0a0a",
              lineHeight: 1.2,
            }}>
              10 Core Patterns — Drop Format
            </div>
          </div>
          <button
            onClick={() => { setQuizMode(!quizMode); setShowSkeleton(false); setShowTwists(false); setShowProblems(false); }}
            style={{
              padding: "8px 16px",
              fontSize: "12px",
              fontWeight: 600,
              fontFamily: "'IBM Plex Mono', monospace",
              color: quizMode ? "#fff" : "#0a0a0a",
              background: quizMode ? "#0a0a0a" : "#fff",
              border: "1.5px solid #0a0a0a",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {quizMode ? "◼ EXIT QUIZ" : "▶ QUIZ MODE"}
          </button>
        </div>

        {/* Pattern Tabs */}
        <div style={{
          display: "flex",
          gap: "4px",
          overflowX: "auto",
          paddingBottom: "4px",
        }}>
          {patterns.map((pat, i) => (
            <button
              key={i}
              onClick={() => { setSelected(i); setShowSkeleton(false); setShowTwists(false); setShowProblems(false); }}
              style={tabStyle(selected === i)}
            >
              {pat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: "20px 24px", maxWidth: "900px" }}>
        {/* Pattern Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <span style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "20px",
            fontWeight: 700,
          }}>
            {p.name}
          </span>
          <span style={{
            fontSize: "11px",
            fontWeight: 600,
            padding: "3px 10px",
            borderRadius: "100px",
            background: fc.bg,
            color: fc.text,
            border: `1px solid ${fc.border}`,
          }}>
            {p.freq}
          </span>
        </div>

        {/* SIGNAL */}
        <Section title="SIGNAL — When You See These Words, Reach For This">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {p.signals.map((s, i) => (
              <span key={i} style={{
                fontSize: "13px",
                padding: "5px 12px",
                background: "#f5f5f4",
                border: "1px solid #e7e5e4",
                borderRadius: "4px",
                fontWeight: 500,
              }}>
                {quizMode ? "▮▮▮▮▮▮" : s}
              </span>
            ))}
          </div>
          {quizMode && <QuizHint text="Can you list the trigger signals for this pattern?" />}
        </Section>

        {/* I/O SHAPE */}
        <Section title="I/O SHAPE">
          <div style={{ display: "flex", gap: "12px", alignItems: "stretch", flexWrap: "wrap" }}>
            <IOBox label="INPUT" content={quizMode ? "???" : p.io.input} color="#059669" />
            <div style={{ display: "flex", alignItems: "center", fontSize: "18px", color: "#999", fontWeight: 700 }}>→</div>
            <IOBox label="OUTPUT" content={quizMode ? "???" : p.io.output} color="#7c3aed" />
          </div>
        </Section>

        {/* CORE IDEA */}
        <Section title="CORE IDEA — One Sentence, This Is Why It Works">
          <div style={{
            fontSize: "14px",
            lineHeight: 1.7,
            fontFamily: "'IBM Plex Sans', sans-serif",
            color: "#292524",
            padding: "14px 16px",
            background: "#fffbeb",
            border: "1px solid #fde68a",
            borderRadius: "6px",
            fontWeight: 500,
          }}>
            {quizMode ? "In your own words — why does this pattern achieve better time complexity than brute force?" : p.core}
          </div>
        </Section>

        {/* SKELETON */}
        <RevealSection
          title="SKELETON — Minimal Template"
          show={showSkeleton}
          onToggle={() => setShowSkeleton(!showSkeleton)}
        >
          <pre style={{
            fontSize: "12.5px",
            lineHeight: 1.65,
            padding: "16px",
            background: "#1a1a1a",
            color: "#e5e5e5",
            borderRadius: "6px",
            overflow: "auto",
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {p.skeleton}
          </pre>
        </RevealSection>

        {/* TWISTS */}
        <RevealSection
          title="TWISTS — One Change, Different Pattern"
          show={showTwists}
          onToggle={() => setShowTwists(!showTwists)}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {p.twists.map((t, i) => (
              <div key={i} style={{
                padding: "12px 16px",
                background: "#fff",
                border: "1px solid #e7e5e4",
                borderRadius: "6px",
              }}>
                <div style={{ fontSize: "12px", color: "#dc2626", fontWeight: 600, marginBottom: "4px" }}>
                  IF: {t.change}
                </div>
                <div style={{ fontSize: "13px", fontFamily: "'IBM Plex Sans', sans-serif", color: "#44403c", fontWeight: 500 }}>
                  THEN → {t.becomes}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* PRACTICE PROBLEMS */}
        <RevealSection
          title="PRACTICE — Start Here"
          show={showProblems}
          onToggle={() => setShowProblems(!showProblems)}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {p.problems.map((prob, i) => (
              <div key={i} style={{
                fontSize: "13px",
                padding: "8px 12px",
                background: i === 0 ? "#f0fdf4" : "#fff",
                border: `1px solid ${i === 0 ? "#bbf7d0" : "#e7e5e4"}`,
                borderRadius: "4px",
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontWeight: i === 0 ? 600 : 400,
                color: "#292524",
              }}>
                {i === 0 && <span style={{ color: "#16a34a", marginRight: "6px" }}>★</span>}
                {prob}
              </div>
            ))}
          </div>
        </RevealSection>

        {/* Quick Reference Strip */}
        <div style={{
          marginTop: "28px",
          padding: "16px",
          background: "#f5f5f4",
          borderRadius: "8px",
          border: "1px solid #e7e5e4",
        }}>
          <div style={{
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#999",
            marginBottom: "10px"
          }}>
            DECISION ROUTER — "I see X, so I use Y"
          </div>
          <div style={{ fontSize: "12px", lineHeight: 2, fontFamily: "'IBM Plex Mono', monospace", color: "#44403c" }}>
            {[
              ["contiguous sub-[array|string] + constraint", "→ Sliding Window"],
              ["sorted + pair/target", "→ Two Pointers"],
              ["grid/graph + reachability/components", "→ BFS or DFS"],
              ["sorted OR monotonic condition on search space", "→ Binary Search"],
              ["count ways / min cost / optimal with overlap", "→ DP"],
              ["generate ALL valid [combos|perms|subsets]", "→ Backtracking"],
              ["dependencies / ordering", "→ Topological Sort"],
              ["top K / stream / merge K sorted", "→ Heap"],
              ["next greater/smaller for each element", "→ Monotonic Stack"],
              ["dynamic grouping / equivalence classes", "→ Union-Find"],
            ].map(([signal, pattern], i) => (
              <div key={i} style={{ display: "flex", gap: "8px" }}>
                <span style={{ color: "#999", minWidth: "16px" }}>{String(i+1).padStart(2, '0')}</span>
                <span>{signal} <span style={{ color: "#dc2626", fontWeight: 600 }}>{pattern}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <div style={{
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#a8a29e",
        marginBottom: "8px",
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function RevealSection({ title, show, onToggle, children }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <button
        onClick={onToggle}
        style={{
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: show ? "#0a0a0a" : "#a8a29e",
          background: "none",
          border: "none",
          cursor: "pointer",
          marginBottom: "8px",
          fontFamily: "'IBM Plex Mono', monospace",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span style={{ fontSize: "8px", transition: "transform 0.15s", transform: show ? "rotate(90deg)" : "rotate(0deg)" }}>▶</span>
        {title}
      </button>
      {show && <div style={{ animation: "fadeIn 0.15s" }}>{children}</div>}
    </div>
  );
}

function IOBox({ label, content, color }) {
  return (
    <div style={{
      flex: 1,
      minWidth: "200px",
      padding: "10px 14px",
      background: "#fff",
      border: "1px solid #e7e5e4",
      borderRadius: "6px",
      borderLeft: `3px solid ${color}`,
    }}>
      <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", color, marginBottom: "4px" }}>
        {label}
      </div>
      <div style={{ fontSize: "13px", fontFamily: "'IBM Plex Sans', sans-serif", color: "#292524" }}>
        {content}
      </div>
    </div>
  );
}

function QuizHint({ text }) {
  return (
    <div style={{
      marginTop: "8px",
      fontSize: "12px",
      fontStyle: "italic",
      color: "#a8a29e",
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {text}
    </div>
  );
}
