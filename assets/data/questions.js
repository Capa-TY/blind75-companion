/* ==========================================================================
   Blind 75 陪練系統 - 題庫資料層（單一資料來源）
   index.html 與 question.html 共同讀取本檔。

   【新增題目 SOP（依 AGENTS.md）】
   以 id 定位題目，補齊以下欄位即完成「上架」：
     description : 題目敘述（純文字）
     examples    : 字串陣列，每筆為一段 Input/Output/Explanation
     constraints : 限制條件字串陣列
     hints       : 三層漸進式提示 [{ level, type: concept|logic|code-hint, message }]
                   ※ 嚴禁直接給出完整解答程式碼
   選填欄位（有則啟用 Code Sandbox 判題，執行語言為 Python／Pyodide）：
     starter     : Python 起始骨架字串（函式名用 snake_case）
     runner      : { fn: "Python 函式名", cases: [{ args: [引數...], expect: "預期輸出之緊湊 JSON 字串（無空格）" }] }
   尚未補齊的題目僅保留基本欄位，頁面會顯示「未上線」。
   ========================================================================== */

const BLIND_75 = [
  // --- Array (10) ---
  {
    id: 1,
    title: "Two Sum",
    slug: "two-sum",
    topic: "Array",
    diff: "Easy",
    description: "給定一個整數陣列 nums 和一個整數 target，請在陣列中找出「恰好和為 target」的兩個整數，並回傳它們的索引值。假設每個輸入都恰好只有一個解，且同一個元素不可重複使用。你可以依任意順序回傳答案。",
    examples: [
      "Input:  nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: nums[0] + nums[1] == 9，所以回傳 [0, 1]。",
      "Input:  nums = [3,2,4], target = 6\nOutput: [1,2]",
      "Input:  nums = [3,3], target = 6\nOutput: [0,1]"
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "只存在一個有效答案"
    ],
    hints: [
      { level: 1, type: "concept",   message: "思考一下，我們需要找到兩個數字的總和。重點是：當你盯著某個數字時，你其實在問「另一個數字出現了嗎？」有沒有什麼資料結構可以幫我們快速記住已經看過的數字、並即時查詢？" },
      { level: 2, type: "logic",     message: "試試看 Hash Map。當你走訪陣列到 nums[i] 時，把問題轉成：「target 減去 nums[i] 的差值，是不是已經在 Map 裡了？」邊走訪邊把「數字 → 索引」存進去，就能邊存邊查。" },
      { level: 3, type: "code-hint", message: "時間複雜度目標是 O(n)，只需走訪陣列一次。對每個元素：先檢查 map 是否已含 target - nums[i]，有則回傳兩位索引；沒有才把 nums[i] 與其索引存入 map。注意順序——先查再存，可避免同一元素被重複使用。" }
    ],
    starter: "def two_sum(nums, target):\n    # 在這裡寫下你的解法，回傳 [i, j]\n    pass\n",
    runner: {
      fn: "two_sum",
      cases: [
        { args: [[2, 7, 11, 15], 9], expect: "[0,1]" },
        { args: [[3, 2, 4], 6], expect: "[1,2]" },
        { args: [[3, 3], 6], expect: "[0,1]" }
      ]
    }
  },
  { id: 121, title: "Best Time to Buy and Sell Stock", slug: "best-time-to-buy-and-sell-stock", topic: "Array", diff: "Easy" },
  { id: 217, title: "Contains Duplicate", slug: "contains-duplicate", topic: "Array", diff: "Easy" },
  { id: 238, title: "Product of Array Except Self", slug: "product-of-array-except-self", topic: "Array", diff: "Medium" },
  { id: 53,  title: "Maximum Subarray", slug: "maximum-subarray", topic: "Array", diff: "Medium" },
  { id: 152, title: "Maximum Product Subarray", slug: "maximum-product-subarray", topic: "Array", diff: "Medium" },
  { id: 153, title: "Find Minimum in Rotated Sorted Array", slug: "find-minimum-in-rotated-sorted-array", topic: "Array", diff: "Medium" },
  { id: 33,  title: "Search in Rotated Sorted Array", slug: "search-in-rotated-sorted-array", topic: "Array", diff: "Medium" },
  { id: 15,  title: "3Sum", slug: "3sum", topic: "Array", diff: "Medium" },
  { id: 11,  title: "Container With Most Water", slug: "container-with-most-water", topic: "Array", diff: "Medium" },
  // --- Binary (5) ---
  { id: 371, title: "Sum of Two Integers", slug: "sum-of-two-integers", topic: "Binary", diff: "Medium" },
  { id: 191, title: "Number of 1 Bits", slug: "number-of-1-bits", topic: "Binary", diff: "Easy" },
  { id: 338, title: "Counting Bits", slug: "counting-bits", topic: "Binary", diff: "Easy" },
  { id: 268, title: "Missing Number", slug: "missing-number", topic: "Binary", diff: "Easy" },
  { id: 190, title: "Reverse Bits", slug: "reverse-bits", topic: "Binary", diff: "Easy" },
  // --- Dynamic Programming (11) ---
  { id: 70,   title: "Climbing Stairs", slug: "climbing-stairs", topic: "DP", diff: "Easy" },
  { id: 322,  title: "Coin Change", slug: "coin-change", topic: "DP", diff: "Medium" },
  { id: 300,  title: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", topic: "DP", diff: "Medium" },
  { id: 1143, title: "Longest Common Subsequence", slug: "longest-common-subsequence", topic: "DP", diff: "Medium" },
  { id: 139,  title: "Word Break", slug: "word-break", topic: "DP", diff: "Medium" },
  { id: 39,   title: "Combination Sum", slug: "combination-sum", topic: "DP", diff: "Medium" },
  { id: 198,  title: "House Robber", slug: "house-robber", topic: "DP", diff: "Medium" },
  { id: 213,  title: "House Robber II", slug: "house-robber-ii", topic: "DP", diff: "Medium" },
  { id: 91,   title: "Decode Ways", slug: "decode-ways", topic: "DP", diff: "Medium" },
  { id: 62,   title: "Unique Paths", slug: "unique-paths", topic: "DP", diff: "Medium" },
  { id: 55,   title: "Jump Game", slug: "jump-game", topic: "DP", diff: "Medium" },
  // --- Graph (8) ---
  { id: 133, title: "Clone Graph", slug: "clone-graph", topic: "Graph", diff: "Medium" },
  { id: 207, title: "Course Schedule", slug: "course-schedule", topic: "Graph", diff: "Medium" },
  { id: 417, title: "Pacific Atlantic Water Flow", slug: "pacific-atlantic-water-flow", topic: "Graph", diff: "Medium" },
  { id: 200, title: "Number of Islands", slug: "number-of-islands", topic: "Graph", diff: "Medium" },
  { id: 128, title: "Longest Consecutive Sequence", slug: "longest-consecutive-sequence", topic: "Graph", diff: "Medium" },
  { id: 269, title: "Alien Dictionary", slug: "alien-dictionary", topic: "Graph", diff: "Hard" },
  { id: 261, title: "Graph Valid Tree", slug: "graph-valid-tree", topic: "Graph", diff: "Medium" },
  { id: 323, title: "Number of Connected Components in an Undirected Graph", slug: "number-of-connected-components-in-an-undirected-graph", topic: "Graph", diff: "Medium" },
  // --- Interval (5) ---
  { id: 57,  title: "Insert Interval", slug: "insert-interval", topic: "Interval", diff: "Medium" },
  { id: 56,  title: "Merge Intervals", slug: "merge-intervals", topic: "Interval", diff: "Medium" },
  { id: 435, title: "Non-overlapping Intervals", slug: "non-overlapping-intervals", topic: "Interval", diff: "Medium" },
  { id: 252, title: "Meeting Rooms", slug: "meeting-rooms", topic: "Interval", diff: "Easy" },
  { id: 253, title: "Meeting Rooms II", slug: "meeting-rooms-ii", topic: "Interval", diff: "Medium" },
  // --- Linked List (6) ---
  { id: 206, title: "Reverse Linked List", slug: "reverse-linked-list", topic: "Linked List", diff: "Easy" },
  { id: 141, title: "Linked List Cycle", slug: "linked-list-cycle", topic: "Linked List", diff: "Easy" },
  { id: 21,  title: "Merge Two Sorted Lists", slug: "merge-two-sorted-lists", topic: "Linked List", diff: "Easy" },
  { id: 23,  title: "Merge K Sorted Lists", slug: "merge-k-sorted-lists", topic: "Linked List", diff: "Hard" },
  { id: 19,  title: "Remove Nth Node From End of List", slug: "remove-nth-node-from-end-of-list", topic: "Linked List", diff: "Medium" },
  { id: 143, title: "Reorder List", slug: "reorder-list", topic: "Linked List", diff: "Medium" },
  // --- Matrix (4) ---
  { id: 73, title: "Set Matrix Zeroes", slug: "set-matrix-zeroes", topic: "Matrix", diff: "Medium" },
  { id: 54, title: "Spiral Matrix", slug: "spiral-matrix", topic: "Matrix", diff: "Medium" },
  { id: 48, title: "Rotate Image", slug: "rotate-image", topic: "Matrix", diff: "Medium" },
  { id: 79, title: "Word Search", slug: "word-search", topic: "Matrix", diff: "Medium" },
  // --- String (10) ---
  { id: 3,   title: "Longest Substring Without Repeating Characters", slug: "longest-substring-without-repeating-characters", topic: "String", diff: "Medium" },
  { id: 424, title: "Longest Repeating Character Replacement", slug: "longest-repeating-character-replacement", topic: "String", diff: "Medium" },
  { id: 76,  title: "Minimum Window Substring", slug: "minimum-window-substring", topic: "String", diff: "Hard" },
  { id: 242, title: "Valid Anagram", slug: "valid-anagram", topic: "String", diff: "Easy" },
  { id: 49,  title: "Group Anagrams", slug: "group-anagrams", topic: "String", diff: "Medium" },
  { id: 20,  title: "Valid Parentheses", slug: "valid-parentheses", topic: "String", diff: "Easy" },
  { id: 125, title: "Valid Palindrome", slug: "valid-palindrome", topic: "String", diff: "Easy" },
  { id: 5,   title: "Longest Palindromic Substring", slug: "longest-palindromic-substring", topic: "String", diff: "Medium" },
  { id: 647, title: "Palindromic Substrings", slug: "palindromic-substrings", topic: "String", diff: "Medium" },
  { id: 271, title: "Encode and Decode Strings", slug: "encode-and-decode-strings", topic: "String", diff: "Medium" },
  // --- Tree (11) ---
  { id: 104, title: "Maximum Depth of Binary Tree", slug: "maximum-depth-of-binary-tree", topic: "Tree", diff: "Easy" },
  { id: 100, title: "Same Tree", slug: "same-tree", topic: "Tree", diff: "Easy" },
  { id: 226, title: "Invert Binary Tree", slug: "invert-binary-tree", topic: "Tree", diff: "Easy" },
  { id: 124, title: "Binary Tree Maximum Path Sum", slug: "binary-tree-maximum-path-sum", topic: "Tree", diff: "Hard" },
  { id: 102, title: "Binary Tree Level Order Traversal", slug: "binary-tree-level-order-traversal", topic: "Tree", diff: "Medium" },
  { id: 297, title: "Serialize and Deserialize Binary Tree", slug: "serialize-and-deserialize-binary-tree", topic: "Tree", diff: "Hard" },
  { id: 572, title: "Subtree of Another Tree", slug: "subtree-of-another-tree", topic: "Tree", diff: "Easy" },
  { id: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", slug: "construct-binary-tree-from-preorder-and-inorder-traversal", topic: "Tree", diff: "Medium" },
  { id: 98,  title: "Validate Binary Search Tree", slug: "validate-binary-search-tree", topic: "Tree", diff: "Medium" },
  { id: 230, title: "Kth Smallest Element in a BST", slug: "kth-smallest-element-in-a-bst", topic: "Tree", diff: "Medium" },
  { id: 235, title: "Lowest Common Ancestor of a Binary Search Tree", slug: "lowest-common-ancestor-of-a-binary-search-tree", topic: "Tree", diff: "Medium" },
  // --- Trie (3) ---
  { id: 208, title: "Implement Trie (Prefix Tree)", slug: "implement-trie-prefix-tree", topic: "Trie", diff: "Medium" },
  { id: 211, title: "Design Add and Search Words Data Structure", slug: "design-add-and-search-words-data-structure", topic: "Trie", diff: "Medium" },
  { id: 212, title: "Word Search II", slug: "word-search-ii", topic: "Trie", diff: "Hard" },
  // --- Heap (2) ---
  { id: 347, title: "Top K Frequent Elements", slug: "top-k-frequent-elements", topic: "Heap", diff: "Medium" },
  { id: 295, title: "Find Median from Data Stream", slug: "find-median-from-data-stream", topic: "Heap", diff: "Hard" }
];
