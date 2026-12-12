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
   進階 runner 欄位（types / expr / mode:"ops"）請見 AGENTS.md。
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
  {
    id: 121,
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    topic: "Array",
    diff: "Easy",
    description: "給定一個整數陣列 prices，其中 prices[i] 代表某支股票在第 i 天的價格。你只能選擇「某一天買入」，並在「之後的另一天賣出」，最多完成一筆交易。請回傳你能獲得的最大利潤；若無法獲得任何利潤，回傳 0。",
    examples: [
      "Input:  prices = [7,1,5,3,6,4]\nOutput: 5\nExplanation: 第 2 天（價格 1）買入、第 5 天（價格 6）賣出，利潤 = 6 - 1 = 5。注意不能先賣再買。",
      "Input:  prices = [7,6,4,3,1]\nOutput: 0\nExplanation: 價格一路下跌，沒有任何能獲利的交易，所以回傳 0。"
    ],
    constraints: [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "想像你一天一天往後看價格。對於「今天賣出」這個決定，你最希望過去哪一天買入？只需要知道過去的什麼資訊，就能算出今天賣出的最大利潤？" },
      { level: 2, type: "logic", message: "賣出價格固定時，買入價格當然越低越好。所以走訪陣列時，維護一個變數記錄「到目前為止看過的最低價」，並把「今天價格 − 歷史最低價」當成今天賣出的候選利潤，持續更新全域最大值。" },
      { level: 3, type: "code-hint", message: "只需單次走訪，O(n) 時間、O(1) 空間。每天做兩件事：①用今天價格更新最低價 ②用（今天價格 − 最低價）更新最大利潤。最大利潤初始為 0，這樣在價格一路下跌時自然回傳 0。" }
    ],
    starter: "def max_profit(prices):\n    # 回傳最大利潤；若無法獲利回傳 0\n    pass\n",
    runner: {
      fn: "max_profit",
      cases: [
        { args: [[7,1,5,3,6,4]], expect: "5" },
        { args: [[7,6,4,3,1]], expect: "0" },
        { args: [[1]], expect: "0" },
        { args: [[2,4,1]], expect: "2" },
        { args: [[3,2,6,5,0,3]], expect: "4" },
        { args: [[1,2]], expect: "1" }
      ]
    }
  },
  {
    id: 217,
    title: "Contains Duplicate",
    slug: "contains-duplicate",
    topic: "Array",
    diff: "Easy",
    description: "給定一個整數陣列 nums，如果陣列中有任何數值出現至少兩次，回傳 true；如果每個元素都互不相同，回傳 false。",
    examples: [
      "Input:  nums = [1,2,3,1]\nOutput: true\nExplanation: 數字 1 出現了兩次。",
      "Input:  nums = [1,2,3,4]\nOutput: false\nExplanation: 所有元素都不重複。",
      "Input:  nums = [1,1,1,3,3,4,3,2,4,2]\nOutput: true"
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    hints: [
      { level: 1, type: "concept", message: "最直覺的做法是兩層迴圈比較每一對元素，但這樣是 O(n²)。有沒有辦法讓「這個數字以前出現過嗎？」變成一個很快的查詢？" },
      { level: 2, type: "logic", message: "使用 Set（集合）。走訪陣列時，若當前數字已經在 Set 裡，就代表重複；否則把它加進 Set。另一個思路是先排序，這樣重複的元素會相鄰，只需檢查相鄰兩個是否相等。" },
      { level: 3, type: "code-hint", message: "Set 版本：O(n) 時間、O(n) 空間。對每個元素先查再存；一旦查到就能提早回傳 True。走完整個陣列都沒查到才回傳 False。排序版本則是 O(n log n) 時間、不需額外集合，可以思考兩者的取捨。" }
    ],
    starter: "def contains_duplicate(nums):\n    # 有重複回傳 True，否則回傳 False\n    pass\n",
    runner: {
      fn: "contains_duplicate",
      cases: [
        { args: [[1,2,3,1]], expect: "true" },
        { args: [[1,2,3,4]], expect: "false" },
        { args: [[1,1,1,3,3,4,3,2,4,2]], expect: "true" },
        { args: [[1]], expect: "false" },
        { args: [[-1,-1]], expect: "true" },
        { args: [[0,4,5,0,3,6]], expect: "true" }
      ]
    }
  },
  {
    id: 238,
    title: "Product of Array Except Self",
    slug: "product-of-array-except-self",
    topic: "Array",
    diff: "Medium",
    description: "給定一個整數陣列 nums，請回傳一個陣列 answer，其中 answer[i] 等於 nums 中「除了 nums[i] 以外」所有元素的乘積。題目保證任何前綴或後綴的乘積都在 32 位元整數範圍內。你必須設計出 O(n) 時間的演算法，而且「不可以使用除法」。",
    examples: [
      "Input:  nums = [1,2,3,4]\nOutput: [24,12,8,6]",
      "Input:  nums = [-1,1,0,-3,3]\nOutput: [0,0,9,0,0]\nExplanation: 因為陣列裡有 0，除了 0 本身那格以外，其餘位置的乘積都包含 0。"
    ],
    constraints: [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30",
      "任何前綴或後綴的乘積皆在 32 位元整數範圍內",
      "進階：能否只用 O(1) 額外空間（輸出陣列不計）？"
    ],
    hints: [
      { level: 1, type: "concept", message: "不能用除法（而且陣列有 0 時除法本來就行不通）。換個角度：answer[i] 可以拆成「i 左邊所有元素的乘積」乘以「i 右邊所有元素的乘積」。" },
      { level: 2, type: "logic", message: "先從左到右掃一遍，記錄每個位置「左側累積乘積」；再從右到左掃一遍，把「右側累積乘積」乘進去。兩個方向各一次，就能得到每個位置的答案。" },
      { level: 3, type: "code-hint", message: "第一輪：result[i] = 位置 i 左邊所有元素的乘積（result[0] = 1）。第二輪：用一個變數 right 從 1 開始，從尾端往前走，每一步先 result[i] *= right，再 right *= nums[i]。這樣只需要輸出陣列加一個變數，空間 O(1)（不計輸出）。" }
    ],
    starter: "def product_except_self(nums):\n    # 回傳 answer 陣列，不可使用除法\n    pass\n",
    runner: {
      fn: "product_except_self",
      cases: [
        { args: [[1,2,3,4]], expect: "[24,12,8,6]" },
        { args: [[-1,1,0,-3,3]], expect: "[0,0,9,0,0]" },
        { args: [[2,3]], expect: "[3,2]" },
        { args: [[0,0]], expect: "[0,0]" },
        { args: [[1,1,1]], expect: "[1,1,1]" },
        { args: [[5,0,2]], expect: "[0,10,0]" }
      ]
    }
  },
  {
    id: 53,
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    topic: "Array",
    diff: "Medium",
    description: "給定一個整數陣列 nums，請找出一段「連續」且「至少包含一個元素」的子陣列，使其元素總和最大，並回傳這個最大總和。",
    examples: [
      "Input:  nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nExplanation: 子陣列 [4,-1,2,1] 的總和為 6，是所有連續子陣列中最大的。",
      "Input:  nums = [1]\nOutput: 1",
      "Input:  nums = [5,4,-1,7,8]\nOutput: 23\nExplanation: 整個陣列的總和即為最大。"
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
      "進階：試著寫出 O(n) 解法，再思考分治（Divide and Conquer）的做法。"
    ],
    hints: [
      { level: 1, type: "concept", message: "暴力法要枚舉所有起點與終點，是 O(n²) 以上。換個問法：「以第 i 個元素『結尾』的最大子陣列和」，能不能靠「以 i-1 結尾的最大和」推出來？" },
      { level: 2, type: "logic", message: "對每個位置 i，只有兩種選擇：把 nums[i] 接在前面那段子陣列後面，或是從 nums[i] 重新開始。如果前面累積的和是負的，它只會拖累你，不如直接重新開始。這就是 Kadane's Algorithm。" },
      { level: 3, type: "code-hint", message: "維護兩個變數：cur（以當前元素結尾的最大和）與 best（目前見過的最大值）。更新方式：cur = max(nums[i], cur + nums[i])，然後 best = max(best, cur)。初始值請用 nums[0]，這樣全為負數的陣列也能正確回傳最大的那個負數。" }
    ],
    starter: "def max_sub_array(nums):\n    # 回傳最大的連續子陣列總和\n    pass\n",
    runner: {
      fn: "max_sub_array",
      cases: [
        { args: [[-2,1,-3,4,-1,2,1,-5,4]], expect: "6" },
        { args: [[1]], expect: "1" },
        { args: [[5,4,-1,7,8]], expect: "23" },
        { args: [[-3,-2,-1]], expect: "-1" },
        { args: [[-2,-1]], expect: "-1" },
        { args: [[8,-19,5,-4,20]], expect: "21" }
      ]
    }
  },
  {
    id: 152,
    title: "Maximum Product Subarray",
    slug: "maximum-product-subarray",
    topic: "Array",
    diff: "Medium",
    description: "給定一個整數陣列 nums，請找出一段「連續」且非空的子陣列，使其元素乘積最大，並回傳這個最大乘積。測資保證答案可以用 32 位元整數表示。",
    examples: [
      "Input:  nums = [2,3,-2,4]\nOutput: 6\nExplanation: 子陣列 [2,3] 的乘積為 6。",
      "Input:  nums = [-2,0,-1]\nOutput: 0\nExplanation: 答案不可能是 2，因為 [-2,-1] 不是連續子陣列。"
    ],
    constraints: [
      "1 <= nums.length <= 2 * 10^4",
      "-10 <= nums[i] <= 10",
      "任何前綴或後綴的乘積皆在 32 位元整數範圍內"
    ],
    hints: [
      { level: 1, type: "concept", message: "這題看起來像 Maximum Subarray，但乘法有個關鍵差異：負數乘以負數會變正數。所以「目前最小的乘積」可能在下一步變成「最大的乘積」。" },
      { level: 2, type: "logic", message: "在每個位置同時維護兩個值：以當前元素結尾的「最大乘積」與「最小乘積」。遇到負數時，這兩者的角色會互換。遇到 0 則會讓兩者都歸零，相當於重新開始。" },
      { level: 3, type: "code-hint", message: "對每個元素 x，計算三個候選：x 本身、x × 前一個最大值、x × 前一個最小值。新的最大值取三者最大、新的最小值取三者最小（注意更新時要用舊值，別讓更新順序互相污染）。答案是過程中最大值的最大紀錄。時間 O(n)、空間 O(1)。" }
    ],
    starter: "def max_product(nums):\n    # 回傳最大的連續子陣列乘積\n    pass\n",
    runner: {
      fn: "max_product",
      cases: [
        { args: [[2,3,-2,4]], expect: "6" },
        { args: [[-2,0,-1]], expect: "0" },
        { args: [[-2,3,-4]], expect: "24" },
        { args: [[-2]], expect: "-2" },
        { args: [[0,2]], expect: "2" },
        { args: [[2,-5,-2,-4,3]], expect: "24" }
      ]
    }
  },
  {
    id: 153,
    title: "Find Minimum in Rotated Sorted Array",
    slug: "find-minimum-in-rotated-sorted-array",
    topic: "Array",
    diff: "Medium",
    description: "一個長度為 n、元素互不相同的遞增排序陣列，被旋轉了 1 到 n 次後得到 nums。例如 [0,1,2,4,5,6,7] 旋轉 4 次會得到 [4,5,6,7,0,1,2]。請找出並回傳陣列中的最小元素。你必須設計出時間複雜度為 O(log n) 的演算法。",
    examples: [
      "Input:  nums = [3,4,5,1,2]\nOutput: 1\nExplanation: 原陣列為 [1,2,3,4,5]，旋轉 3 次後得到。",
      "Input:  nums = [4,5,6,7,0,1,2]\nOutput: 0",
      "Input:  nums = [11,13,15,17]\nOutput: 11\nExplanation: 旋轉 4 次等於沒有旋轉，最小值是第一個元素。"
    ],
    constraints: [
      "n == nums.length",
      "1 <= n <= 5000",
      "-5000 <= nums[i] <= 5000",
      "nums 中所有元素互不相同",
      "nums 原本是遞增排序，並被旋轉了 1 到 n 次"
    ],
    hints: [
      { level: 1, type: "concept", message: "要求 O(log n)，那就是二分搜尋的訊號。但陣列不是完整排序的，要怎麼決定每次丟掉左半還是右半？試著觀察：最小值是整個陣列的「斷點」，它左邊與右邊各自都是遞增的。" },
      { level: 2, type: "logic", message: "比較 nums[mid] 與 nums[right]：如果 nums[mid] > nums[right]，代表斷點（最小值）在 mid 的右邊；否則最小值在 mid 或 mid 的左邊。用這個判斷持續縮小範圍。" },
      { level: 3, type: "code-hint", message: "令 left=0、right=n-1，當 left < right 時：算 mid，若 nums[mid] > nums[right] 則 left = mid + 1，否則 right = mid（注意不是 mid - 1，因為 mid 本身可能就是最小值）。迴圈結束時 left 就是最小值的位置。" }
    ],
    starter: "def find_min(nums):\n    # 回傳旋轉排序陣列中的最小值，需 O(log n)\n    pass\n",
    runner: {
      fn: "find_min",
      cases: [
        { args: [[3,4,5,1,2]], expect: "1" },
        { args: [[4,5,6,7,0,1,2]], expect: "0" },
        { args: [[11,13,15,17]], expect: "11" },
        { args: [[2,1]], expect: "1" },
        { args: [[1]], expect: "1" },
        { args: [[5,1,2,3,4]], expect: "1" }
      ]
    }
  },
  {
    id: 33,
    title: "Search in Rotated Sorted Array",
    slug: "search-in-rotated-sorted-array",
    topic: "Array",
    diff: "Medium",
    description: "給定一個原本遞增排序、元素互不相同的整數陣列 nums，它在某個未知的樞紐（pivot）處被旋轉過，例如 [0,1,2,4,5,6,7] 可能變成 [4,5,6,7,0,1,2]。給定旋轉後的 nums 與一個整數 target，若 target 存在於 nums 中，回傳其索引；否則回傳 -1。你必須設計出時間複雜度為 O(log n) 的演算法。",
    examples: [
      "Input:  nums = [4,5,6,7,0,1,2], target = 0\nOutput: 4",
      "Input:  nums = [4,5,6,7,0,1,2], target = 3\nOutput: -1",
      "Input:  nums = [1], target = 0\nOutput: -1"
    ],
    constraints: [
      "1 <= nums.length <= 5000",
      "-10^4 <= nums[i] <= 10^4",
      "nums 中所有元素互不相同",
      "nums 原本是遞增排序，並在某個樞紐處被旋轉",
      "-10^4 <= target <= 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "仍然是 O(log n)，所以還是二分搜尋。關鍵觀察：不管 mid 在哪裡，把陣列從 mid 切開後，左半或右半「至少有一邊」是完整遞增的。" },
      { level: 2, type: "logic", message: "每次先判斷哪一半是有序的（比較 nums[left] 與 nums[mid]）。接著檢查 target 是否落在那個有序半邊的範圍內：在的話就往那一半搜；不在就往另一半搜。" },
      { level: 3, type: "code-hint", message: "若 nums[left] <= nums[mid]，左半有序：當 nums[left] <= target < nums[mid] 時 right = mid - 1，否則 left = mid + 1。反之右半有序：當 nums[mid] < target <= nums[right] 時 left = mid + 1，否則 right = mid - 1。找到 nums[mid] == target 就回傳 mid。小心 left == mid 的邊界情況，所以用 <= 比較。" }
    ],
    starter: "def search(nums, target):\n    # 找到回傳索引，找不到回傳 -1，需 O(log n)\n    pass\n",
    runner: {
      fn: "search",
      cases: [
        { args: [[4,5,6,7,0,1,2],0], expect: "4" },
        { args: [[4,5,6,7,0,1,2],3], expect: "-1" },
        { args: [[1],0], expect: "-1" },
        { args: [[1],1], expect: "0" },
        { args: [[3,1],1], expect: "1" },
        { args: [[5,1,3],5], expect: "0" },
        { args: [[4,5,6,7,0,1,2],6], expect: "2" }
      ]
    }
  },
  {
    id: 15,
    title: "3Sum",
    slug: "3sum",
    topic: "Array",
    diff: "Medium",
    description: "給定一個整數陣列 nums，請回傳所有「和為 0」且不重複的三元組 [nums[i], nums[j], nums[k]]，其中 i、j、k 互不相同。解集合中不可包含重複的三元組。\n\n【本站判題規則】為了能用字串比對結果，請讓每個三元組內部由小到大排序，且整個結果依字典序由小到大排序後再回傳（例如 [[-1,-1,2],[-1,0,1]]）。若沒有解，回傳 []。",
    examples: [
      "Input:  nums = [-1,0,1,2,-1,-4]\nOutput: [[-1,-1,2],[-1,0,1]]\nExplanation: 不同的三元組只有 [-1,0,1] 與 [-1,-1,2]。",
      "Input:  nums = [0,1,1]\nOutput: []\nExplanation: 唯一的組合總和不為 0。",
      "Input:  nums = [0,0,0]\nOutput: [[0,0,0]]"
    ],
    constraints: [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5"
    ],
    hints: [
      { level: 1, type: "concept", message: "暴力三層迴圈是 O(n³)，而且去重很麻煩。先想：如果陣列排序過，固定一個數字之後，剩下的問題是不是就變成了 Two Sum（在有序陣列中找和為指定值的兩個數）？" },
      { level: 2, type: "logic", message: "先排序，再逐一固定第一個數字 nums[i]，然後在 i 右側用「雙指針」（一個從左、一個從右）找和為 -nums[i] 的兩個數：和太小就左指針右移，和太大就右指針左移。去重的關鍵是：固定位置與找到答案後，都要跳過相同的值。" },
      { level: 3, type: "code-hint", message: "時間 O(n²)。外層迴圈 i：若 i > 0 且 nums[i] == nums[i-1] 則跳過。內層 left = i+1、right = n-1：總和 < 0 則 left++，> 0 則 right--；等於 0 時記錄答案，然後 left++ 並持續跳過與前一個相同的 left 值。因為已排序，輸出的三元組自然由小到大。" }
    ],
    starter: "def three_sum(nums):\n    # 回傳所有和為 0 且不重複的三元組\n    # 每組由小到大排序，整體也依字典序排序\n    pass\n",
    runner: {
      fn: "three_sum",
      cases: [
        { args: [[-1,0,1,2,-1,-4]], expect: "[[-1,-1,2],[-1,0,1]]" },
        { args: [[0,1,1]], expect: "[]" },
        { args: [[0,0,0]], expect: "[[0,0,0]]" },
        { args: [[-2,0,1,1,2]], expect: "[[-2,0,2],[-2,1,1]]" },
        { args: [[0,0,0,0]], expect: "[[0,0,0]]" },
        { args: [[-4,-2,-2,-2,0,1,2,2,2,3,3,4,4,6,6]], expect: "[[-4,-2,6],[-4,0,4],[-4,1,3],[-4,2,2],[-2,-2,4],[-2,0,2]]" }
      ]
    }
  },
  {
    id: 11,
    title: "Container With Most Water",
    slug: "container-with-most-water",
    topic: "Array",
    diff: "Medium",
    description: "給定一個長度為 n 的整數陣列 height，代表 n 條垂直線，第 i 條線的兩個端點為 (i, 0) 與 (i, height[i])。請找出其中兩條線，與 x 軸共同構成一個容器，使得容器能盛裝的水量最多，並回傳這個最大水量。注意：容器不可以傾斜。",
    examples: [
      "Input:  height = [1,8,6,2,5,4,8,3,7]\nOutput: 49\nExplanation: 選擇索引 1（高 8）與索引 8（高 7）的兩條線，寬度 7、高度取較矮的 7，面積 = 7 × 7 = 49。",
      "Input:  height = [1,1]\nOutput: 1"
    ],
    constraints: [
      "n == height.length",
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "水量 = 兩線距離 × 較矮那條線的高度。暴力枚舉所有線對是 O(n²)。想想看：一開始選最寬的容器（最左與最右）之後，要怎麼移動才有可能得到更大的面積？" },
      { level: 2, type: "logic", message: "使用雙指針從兩端向中間收攏。每次計算目前面積後，移動「較矮」的那一條線：因為寬度一定會變小，只有換掉短板才有機會讓高度變大；移動較高的那條線只會讓面積不增反減。" },
      { level: 3, type: "code-hint", message: "left=0、right=n-1，best=0。迴圈（left < right）：area = (right - left) × min(height[left], height[right])，更新 best；接著若 height[left] < height[right] 則 left++，否則 right--。時間 O(n)、空間 O(1)。" }
    ],
    starter: "def max_area(height):\n    # 回傳容器能盛裝的最大水量\n    pass\n",
    runner: {
      fn: "max_area",
      cases: [
        { args: [[1,8,6,2,5,4,8,3,7]], expect: "49" },
        { args: [[1,1]], expect: "1" },
        { args: [[4,3,2,1,4]], expect: "16" },
        { args: [[1,2,1]], expect: "2" },
        { args: [[2,3,4,5,18,17,6]], expect: "17" },
        { args: [[0,0]], expect: "0" }
      ]
    }
  },
  // --- Binary (5) ---
  {
    id: 371,
    title: "Sum of Two Integers",
    slug: "sum-of-two-integers",
    topic: "Binary",
    diff: "Medium",
    description: "給定兩個整數 a 和 b，請在「不使用 + 與 - 運算子」的情況下，回傳 a 與 b 的總和。",
    examples: [
      "Input:  a = 1, b = 2\nOutput: 3",
      "Input:  a = 2, b = 3\nOutput: 5",
      "Input:  a = -2, b = -3\nOutput: -5"
    ],
    constraints: [
      "-1000 <= a, b <= 1000"
    ],
    hints: [
      { level: 1, type: "concept", message: "先回想二進位加法：每一個位元相加時，「不進位的結果」與「進位」分別對應哪個位元運算（XOR、AND）？" },
      { level: 2, type: "logic", message: "a XOR b 得到「不考慮進位」的和；(a AND b) << 1 得到「進位」。把這兩個結果再相加（同樣的方式），直到進位變成 0 為止。" },
      { level: 3, type: "code-hint", message: "迴圈：while b != 0：carry = (a & b) << 1；a = a ^ b；b = carry。注意：Python 的整數是無限位元，負數不會自然溢位，所以每一步都要用 32 位元遮罩（mask = 0xFFFFFFFF）截斷；結束後若 a > 0x7FFFFFFF，代表它是負數，要用 ~(a ^ mask) 轉換回 Python 的負數。" }
    ],
    starter: "def get_sum(a, b):\n    # 不可使用 + 與 - 運算子\n    pass\n",
    runner: {
      fn: "get_sum",
      cases: [
        { args: [1,2], expect: "3" },
        { args: [2,3], expect: "5" },
        { args: [-1,1], expect: "0" },
        { args: [-2,-3], expect: "-5" },
        { args: [0,0], expect: "0" },
        { args: [1000,-1000], expect: "0" },
        { args: [-12,-8], expect: "-20" },
        { args: [999,1], expect: "1000" }
      ]
    }
  },
  {
    id: 191,
    title: "Number of 1 Bits",
    slug: "number-of-1-bits",
    topic: "Binary",
    diff: "Easy",
    description: "給定一個正整數 n，請回傳 n 的二進位表示中，值為 '1' 的位元個數（又稱 Hamming weight）。",
    examples: [
      "Input:  n = 11\nOutput: 3\nExplanation: 11 的二進位為 1011，共有 3 個 1。",
      "Input:  n = 128\nOutput: 1\nExplanation: 128 的二進位為 10000000，只有 1 個 1。",
      "Input:  n = 2147483645\nOutput: 30"
    ],
    constraints: [
      "1 <= n <= 2^31 - 1",
      "進階：如果這個函式會被呼叫很多次，你會如何優化？"
    ],
    hints: [
      { level: 1, type: "concept", message: "最直覺的做法是每次檢查最低位元是不是 1，然後右移一位，重複 32 次。有沒有更快的方式，只需要迴圈「1 的個數」次？" },
      { level: 2, type: "logic", message: "有個經典技巧：n & (n - 1) 會把 n 最右邊的那個 1 變成 0。每做一次這個操作就消掉一個 1，操作幾次後 n 變成 0，次數就是答案。" },
      { level: 3, type: "code-hint", message: "count = 0；while n：n &= n - 1；count += 1；最後回傳 count。時間複雜度 O(k)，k 是 1 的個數，最壞 O(32)。" }
    ],
    starter: "def hamming_weight(n):\n    # 回傳 n 的二進位中 1 的個數\n    pass\n",
    runner: {
      fn: "hamming_weight",
      cases: [
        { args: [11], expect: "3" },
        { args: [128], expect: "1" },
        { args: [2147483645], expect: "30" },
        { args: [1], expect: "1" },
        { args: [3], expect: "2" },
        { args: [255], expect: "8" },
        { args: [1023], expect: "10" }
      ]
    }
  },
  {
    id: 338,
    title: "Counting Bits",
    slug: "counting-bits",
    topic: "Binary",
    diff: "Easy",
    description: "給定一個整數 n，請回傳一個長度為 n + 1 的陣列 ans，其中 ans[i] 是整數 i 的二進位表示中 1 的個數（0 <= i <= n）。",
    examples: [
      "Input:  n = 2\nOutput: [0,1,1]\nExplanation: 0 → 0、1 → 1、2 → 10。",
      "Input:  n = 5\nOutput: [0,1,1,2,1,2]\nExplanation: 0→0, 1→1, 2→10, 3→11, 4→100, 5→101。"
    ],
    constraints: [
      "0 <= n <= 10^5",
      "進階：能否用 O(n) 時間、一次掃過完成？不要用內建的 popcount 函式。"
    ],
    hints: [
      { level: 1, type: "concept", message: "對每個 i 都單獨算一次位元個數是 O(n log n)。想想 i 與比它小的某個數之間有什麼關係，能不能重複利用已經算好的答案（動態規劃）？" },
      { level: 2, type: "logic", message: "把 i 右移一位（i >> 1）後，只差了最低位元：i 的 1 個數 = (i >> 1) 的 1 個數 + (i 的最低位元，也就是 i & 1)。" },
      { level: 3, type: "code-hint", message: "ans[0] = 0；對 i 從 1 到 n：ans[i] = ans[i >> 1] + (i & 1)。因為 i >> 1 一定比 i 小，所以答案已經算好。時間 O(n)。" }
    ],
    starter: "def count_bits(n):\n    # 回傳長度 n+1 的陣列，ans[i] 為 i 的二進位中 1 的個數\n    pass\n",
    runner: {
      fn: "count_bits",
      cases: [
        { args: [2], expect: "[0,1,1]" },
        { args: [5], expect: "[0,1,1,2,1,2]" },
        { args: [0], expect: "[0]" },
        { args: [1], expect: "[0,1]" },
        { args: [8], expect: "[0,1,1,2,1,2,2,3,1]" },
        { args: [16], expect: "[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,1]" },
        { args: [31], expect: "[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,1,2,2,3,2,3,3,4,2,3,3,4,3,4,4,5]" }
      ]
    }
  },
  {
    id: 268,
    title: "Missing Number",
    slug: "missing-number",
    topic: "Binary",
    diff: "Easy",
    description: "給定一個包含 n 個「互不相同」整數的陣列 nums，這些數字取自範圍 [0, n]。請回傳這個範圍內「沒有出現在 nums 中」的那個數字。",
    examples: [
      "Input:  nums = [3,0,1]\nOutput: 2\nExplanation: n = 3，範圍是 [0,3]，缺少 2。",
      "Input:  nums = [0,1]\nOutput: 2\nExplanation: n = 2，範圍是 [0,2]，缺少 2。",
      "Input:  nums = [9,6,4,2,3,5,7,0,1]\nOutput: 8"
    ],
    constraints: [
      "n == nums.length",
      "1 <= n <= 10^4",
      "0 <= nums[i] <= n",
      "nums 中所有數字互不相同",
      "進階：能否只用 O(1) 額外空間、O(n) 時間？"
    ],
    hints: [
      { level: 1, type: "concept", message: "你知道 0 到 n 全部都出現時的總和是多少嗎？缺少一個數時，實際總和會少多少？" },
      { level: 2, type: "logic", message: "兩種經典解法：①用等差級數公式 n(n+1)/2 減去陣列總和。②利用 XOR 的性質（a ^ a = 0）：把 0..n 與陣列所有元素全部 XOR 起來，成對出現的會互相抵消，剩下的就是缺少的數字。" },
      { level: 3, type: "code-hint", message: "數學版：return n*(n+1)//2 - sum(nums)。XOR 版：res = n；對每個索引 i：res ^= i ^ nums[i]；最後 res 即答案。兩者都是 O(n) 時間、O(1) 空間。" }
    ],
    starter: "def missing_number(nums):\n    # 回傳 [0, n] 中缺少的那個數字\n    pass\n",
    runner: {
      fn: "missing_number",
      cases: [
        { args: [[3,0,1]], expect: "2" },
        { args: [[0,1]], expect: "2" },
        { args: [[9,6,4,2,3,5,7,0,1]], expect: "8" },
        { args: [[0]], expect: "1" },
        { args: [[1]], expect: "0" },
        { args: [[1,2]], expect: "0" }
      ]
    }
  },
  {
    id: 190,
    title: "Reverse Bits",
    slug: "reverse-bits",
    topic: "Binary",
    diff: "Easy",
    description: "給定一個 32 位元的無號整數 n，請將它的二進位位元前後顛倒，回傳顛倒後所代表的整數（同樣視為 32 位元無號整數）。\n\n【本站輸入格式】直接以十進位整數傳入 n。",
    examples: [
      "Input:  n = 43261596\nOutput: 964176192\nExplanation: 43261596 的 32 位元二進位為 00000010100101000001111010011100，顛倒後為 00111001011110000010100101000000，即 964176192。",
      "Input:  n = 4294967293\nOutput: 3221225471\nExplanation: 11111111111111111111111111111101 顛倒後為 10111111111111111111111111111111。"
    ],
    constraints: [
      "0 <= n <= 2^32 - 1",
      "注意要補滿 32 位元，前導 0 也要參與顛倒",
      "進階：如果這個函式會被呼叫很多次，你會如何優化？"
    ],
    hints: [
      { level: 1, type: "concept", message: "把 n 想成 32 個格子。顛倒就是：第 i 位的位元要放到第 31 - i 位。你需要一位一位地取出、再一位一位地放進去。" },
      { level: 2, type: "logic", message: "用一個迴圈跑 32 次：每次取出 n 的最低位元（n & 1），把結果 result 左移一位再接上這個位元；同時把 n 右移一位。這樣最先取出的最低位元，最後會被推到最高位。" },
      { level: 3, type: "code-hint", message: "result = 0；重複 32 次：result = (result << 1) | (n & 1)；n >>= 1。最後回傳 result。固定跑 32 次，所以前導 0 也會被處理到。若要優化多次呼叫，可以思考把 8 位元的反轉結果預先快取。" }
    ],
    starter: "def reverse_bits(n):\n    # 回傳 32 位元顛倒後的整數\n    pass\n",
    runner: {
      fn: "reverse_bits",
      cases: [
        { args: [43261596], expect: "964176192" },
        { args: [4294967293], expect: "3221225471" },
        { args: [0], expect: "0" },
        { args: [1], expect: "2147483648" },
        { args: [2], expect: "1073741824" },
        { args: [4294967295], expect: "4294967295" },
        { args: [2147483648], expect: "1" }
      ]
    }
  },
  // --- Dynamic Programming (11) ---
  {
    id: 70,
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    topic: "DP",
    diff: "Easy",
    description: "你正在爬樓梯，總共需要 n 階才能到達樓頂。每次你可以爬 1 階或 2 階。請問有多少種不同的方式可以爬到樓頂？",
    examples: [
      "Input:  n = 2\nOutput: 2\nExplanation: 有兩種方式：1 階 + 1 階，或 2 階。",
      "Input:  n = 3\nOutput: 3\nExplanation: 有三種方式：1+1+1、1+2、2+1。"
    ],
    constraints: [
      "1 <= n <= 45"
    ],
    hints: [
      { level: 1, type: "concept", message: "先手算 n = 1、2、3、4 的答案，看看有沒有規律。要到達第 n 階，最後一步是從哪裡跳上來的？" },
      { level: 2, type: "logic", message: "最後一步只可能是從第 n-1 階走 1 階，或是從第 n-2 階走 2 階。所以 ways(n) = ways(n-1) + ways(n-2)。這就是費氏數列。" },
      { level: 3, type: "code-hint", message: "不需要整個 dp 陣列，只要保留前兩個值：prev2、prev1，迴圈 n 次更新（cur = prev1 + prev2）。時間 O(n)、空間 O(1)。小心 n = 1 的邊界。" }
    ],
    starter: "def climb_stairs(n):\n    # 回傳爬到第 n 階的不同方式數\n    pass\n",
    runner: {
      fn: "climb_stairs",
      cases: [
        { args: [1], expect: "1" },
        { args: [2], expect: "2" },
        { args: [3], expect: "3" },
        { args: [5], expect: "8" },
        { args: [10], expect: "89" },
        { args: [30], expect: "1346269" },
        { args: [45], expect: "1836311903" }
      ]
    }
  },
  {
    id: 322,
    title: "Coin Change",
    slug: "coin-change",
    topic: "DP",
    diff: "Medium",
    description: "給定一個代表不同面額硬幣的整數陣列 coins，以及一個代表目標金額的整數 amount。請回傳湊出該金額「所需的最少硬幣數量」；如果無法湊出，回傳 -1。每種硬幣的數量都是無限的。",
    examples: [
      "Input:  coins = [1,2,5], amount = 11\nOutput: 3\nExplanation: 11 = 5 + 5 + 1。",
      "Input:  coins = [2], amount = 3\nOutput: -1",
      "Input:  coins = [1], amount = 0\nOutput: 0"
    ],
    constraints: [
      "1 <= coins.length <= 12",
      "1 <= coins[i] <= 2^31 - 1",
      "0 <= amount <= 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "貪心法（先拿最大面額）不一定對，例如 coins = [1,3,4]、amount = 6，貪心會拿 4+1+1 三枚，但最佳是 3+3 兩枚。這類「最少數量」問題，可以從小金額開始往上建構答案。" },
      { level: 2, type: "logic", message: "定義 dp[a] = 湊出金額 a 所需的最少硬幣數。對每個金額 a，嘗試最後一枚用哪個面額 c：dp[a] = min(dp[a - c] + 1)，其中 a - c >= 0 且 dp[a - c] 是可達的。" },
      { level: 3, type: "code-hint", message: "dp 陣列長度 amount+1，dp[0] = 0，其餘初始化為一個很大的數（代表不可達）。外層走金額 1..amount，內層走每種硬幣。最後若 dp[amount] 仍是很大的數，回傳 -1。時間 O(amount × 硬幣種類)。" }
    ],
    starter: "def coin_change(coins, amount):\n    # 回傳最少硬幣數；無法湊出回傳 -1\n    pass\n",
    runner: {
      fn: "coin_change",
      cases: [
        { args: [[1,2,5],11], expect: "3" },
        { args: [[2],3], expect: "-1" },
        { args: [[1],0], expect: "0" },
        { args: [[186,419,83,408],6249], expect: "20" },
        { args: [[2,5,10,1],27], expect: "4" },
        { args: [[1,3,4],6], expect: "2" },
        { args: [[5],5], expect: "1" }
      ]
    }
  },
  {
    id: 300,
    title: "Longest Increasing Subsequence",
    slug: "longest-increasing-subsequence",
    topic: "DP",
    diff: "Medium",
    description: "給定一個整數陣列 nums，請回傳其中「最長嚴格遞增子序列」的長度。子序列是從陣列中刪除零個或多個元素（不改變剩餘元素的相對順序）後得到的序列，不要求元素相鄰。",
    examples: [
      "Input:  nums = [10,9,2,5,3,7,101,18]\nOutput: 4\nExplanation: 最長遞增子序列之一是 [2,3,7,101]，長度為 4。",
      "Input:  nums = [0,1,0,3,2,3]\nOutput: 4",
      "Input:  nums = [7,7,7,7,7,7,7]\nOutput: 1"
    ],
    constraints: [
      "1 <= nums.length <= 2500",
      "-10^4 <= nums[i] <= 10^4",
      "進階：能否設計出 O(n log n) 的解法？"
    ],
    hints: [
      { level: 1, type: "concept", message: "先想「以第 i 個元素『結尾』的最長遞增子序列長度」。要算它，需要看 i 前面哪些元素比 nums[i] 小？" },
      { level: 2, type: "logic", message: "令 dp[i] = 以 nums[i] 結尾的 LIS 長度。對所有 j < i 且 nums[j] < nums[i]，dp[i] = max(dp[j] + 1)；若沒有這樣的 j，dp[i] = 1。答案是 dp 中的最大值。這是 O(n²)。" },
      { level: 3, type: "code-hint", message: "O(n²) 版本用兩層迴圈即可。進階 O(n log n)：維護一個「tails」陣列，tails[k] 表示長度為 k+1 的遞增子序列中最小的結尾值。對每個數用二分搜尋找到第一個 >= x 的位置，替換之；若找不到就 append。最終 tails 的長度就是答案。" }
    ],
    starter: "def length_of_lis(nums):\n    # 回傳最長嚴格遞增子序列的長度\n    pass\n",
    runner: {
      fn: "length_of_lis",
      cases: [
        { args: [[10,9,2,5,3,7,101,18]], expect: "4" },
        { args: [[0,1,0,3,2,3]], expect: "4" },
        { args: [[7,7,7,7]], expect: "1" },
        { args: [[1]], expect: "1" },
        { args: [[4,10,4,3,8,9]], expect: "3" },
        { args: [[1,3,6,7,9,4,10,5,6]], expect: "6" }
      ]
    }
  },
  {
    id: 1143,
    title: "Longest Common Subsequence",
    slug: "longest-common-subsequence",
    topic: "DP",
    diff: "Medium",
    description: "給定兩個字串 text1 和 text2，請回傳它們「最長共同子序列」的長度；若沒有共同子序列，回傳 0。子序列是從字串中刪除零個或多個字元（不改變剩餘字元的相對順序）後得到的新字串。",
    examples: [
      "Input:  text1 = \"abcde\", text2 = \"ace\"\nOutput: 3\nExplanation: 最長共同子序列是 \"ace\"，長度為 3。",
      "Input:  text1 = \"abc\", text2 = \"abc\"\nOutput: 3",
      "Input:  text1 = \"abc\", text2 = \"def\"\nOutput: 0"
    ],
    constraints: [
      "1 <= text1.length, text2.length <= 1000",
      "text1 與 text2 只包含小寫英文字母"
    ],
    hints: [
      { level: 1, type: "concept", message: "這是典型的二維 DP。試著定義：「text1 的前 i 個字元」與「text2 的前 j 個字元」之間的 LCS 長度。" },
      { level: 2, type: "logic", message: "令 dp[i][j] 為 text1[:i] 與 text2[:j] 的 LCS 長度。若 text1[i-1] == text2[j-1]，這個字元可以接在共同子序列後面：dp[i][j] = dp[i-1][j-1] + 1；否則取捨：dp[i][j] = max(dp[i-1][j], dp[i][j-1])。" },
      { level: 3, type: "code-hint", message: "建立 (m+1) × (n+1) 的表，第 0 列與第 0 行都是 0。依序填表，答案在 dp[m][n]。時間與空間皆 O(mn)，因為每格只依賴上一列，也可以壓縮成兩列。" }
    ],
    starter: "def longest_common_subsequence(text1, text2):\n    # 回傳 LCS 的長度\n    pass\n",
    runner: {
      fn: "longest_common_subsequence",
      cases: [
        { args: ["abcde","ace"], expect: "3" },
        { args: ["abc","abc"], expect: "3" },
        { args: ["abc","def"], expect: "0" },
        { args: ["bl","yby"], expect: "1" },
        { args: ["oxcpqrsvwf","shmtulqrypy"], expect: "2" },
        { args: ["a","a"], expect: "1" }
      ]
    }
  },
  {
    id: 139,
    title: "Word Break",
    slug: "word-break",
    topic: "DP",
    diff: "Medium",
    description: "給定一個字串 s 和一個字串字典 wordDict，如果 s 可以被切分成一個或多個「出現在字典中的單字」組成的序列，回傳 true，否則回傳 false。字典中的同一個單字可以重複使用多次。",
    examples: [
      "Input:  s = \"leetcode\", wordDict = [\"leet\",\"code\"]\nOutput: true\nExplanation: \"leetcode\" 可以切成 \"leet\" + \"code\"。",
      "Input:  s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]\nOutput: true\nExplanation: 可以切成 \"apple\" + \"pen\" + \"apple\"，字典中的單字可重複使用。",
      "Input:  s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]\nOutput: false"
    ],
    constraints: [
      "1 <= s.length <= 300",
      "1 <= wordDict.length <= 1000",
      "1 <= wordDict[i].length <= 20",
      "s 與 wordDict[i] 只包含小寫英文字母",
      "wordDict 中所有字串互不相同"
    ],
    hints: [
      { level: 1, type: "concept", message: "如果你知道 s 的前 j 個字元「可以被成功切分」，那麼要判斷前 i 個字元，只需要看從 j 到 i 之間那一段是不是字典裡的單字。" },
      { level: 2, type: "logic", message: "令 dp[i] 表示 s[:i] 是否能被切分。dp[0] = True（空字串）。對每個 i，嘗試所有切點 j < i：若 dp[j] 為真且 s[j:i] 在字典中，則 dp[i] = True。" },
      { level: 3, type: "code-hint", message: "先把 wordDict 轉成 set，這樣查詢 s[j:i] 是 O(1)。雙層迴圈：外層 i 從 1 到 n，內層 j 從 0 到 i-1，一旦找到可行的 j 就可以 break。答案是 dp[n]。時間約 O(n² × 單字長度)。" }
    ],
    starter: "def word_break(s, word_dict):\n    # 回傳 s 是否可以被拆成字典中的單字\n    pass\n",
    runner: {
      fn: "word_break",
      cases: [
        { args: ["leetcode",["leet","code"]], expect: "true" },
        { args: ["applepenapple",["apple","pen"]], expect: "true" },
        { args: ["catsandog",["cats","dog","sand","and","cat"]], expect: "false" },
        { args: ["a",["b"]], expect: "false" },
        { args: ["aaaaaaa",["aaaa","aaa"]], expect: "true" },
        { args: ["cbca",["bc","ca"]], expect: "false" }
      ]
    }
  },
  {
    id: 39,
    title: "Combination Sum",
    slug: "combination-sum",
    topic: "DP",
    diff: "Medium",
    description: "給定一個「互不相同」的整數陣列 candidates 和一個目標整數 target，請回傳所有「總和為 target」的唯一組合。同一個數字可以被重複選取無限次；若至少有一個被選取數字的次數不同，則視為不同組合。\n\n【本站判題規則】為了能用字串比對結果，請讓每個組合內部由小到大排序，且整個結果依字典序由小到大排序後回傳。若無解，回傳 []。",
    examples: [
      "Input:  candidates = [2,3,6,7], target = 7\nOutput: [[2,2,3],[7]]\nExplanation: 2+2+3 = 7、7 = 7，兩種組合。",
      "Input:  candidates = [2,3,5], target = 8\nOutput: [[2,2,2,2],[2,3,3],[3,5]]",
      "Input:  candidates = [2], target = 1\nOutput: []"
    ],
    constraints: [
      "1 <= candidates.length <= 30",
      "2 <= candidates[i] <= 40",
      "candidates 中所有元素互不相同",
      "1 <= target <= 40"
    ],
    hints: [
      { level: 1, type: "concept", message: "這題要列出「所有」組合，而不是只算數量，所以適合用回溯（backtracking）：每走一步決定「選哪個數字」，直到總和剛好等於或超過 target。" },
      { level: 2, type: "logic", message: "為了避免出現重複組合（如 [2,3] 與 [3,2]），先將 candidates 排序，並在遞迴時傳入「起始索引 start」，只允許選擇索引 >= start 的數字。因為同一個數可重複使用，所以選了 candidates[i] 之後，下一層遞迴仍從 i 開始（而不是 i+1）。" },
      { level: 3, type: "code-hint", message: "backtrack(start, remaining, path)：若 remaining == 0，把 path 的複製加入答案；從 i = start 迴圈到尾端，若 candidates[i] > remaining 就 break（已排序，後面更大），否則 path.append → backtrack(i, remaining - candidates[i]) → path.pop()。最後依規則排序輸出。" }
    ],
    starter: "def combination_sum(candidates, target):\n    # 回傳所有總和為 target 的唯一組合\n    # 每組由小到大排序，整體依字典序排序\n    pass\n",
    runner: {
      fn: "combination_sum",
      cases: [
        { args: [[2,3,6,7],7], expect: "[[2,2,3],[7]]" },
        { args: [[2,3,5],8], expect: "[[2,2,2,2],[2,3,3],[3,5]]" },
        { args: [[2],1], expect: "[]" },
        { args: [[3,5,8],11], expect: "[[3,3,5],[3,8]]" },
        { args: [[2,4,6],6], expect: "[[2,2,2],[2,4],[6]]" },
        { args: [[7,3,2],18], expect: "[[2,2,2,2,2,2,2,2,2],[2,2,2,2,2,2,3,3],[2,2,2,2,3,7],[2,2,2,3,3,3,3],[2,2,7,7],[2,3,3,3,7],[3,3,3,3,3,3]]" }
      ]
    }
  },
  {
    id: 198,
    title: "House Robber",
    slug: "house-robber",
    topic: "DP",
    diff: "Medium",
    description: "你是一名專業竊賊，計畫沿著一條街偷竊房屋。每間房屋都有一定金額的現金，唯一的限制是：相鄰的房屋裝有連動的防盜系統，如果你偷了兩間相鄰的房屋，系統會自動報警。給定一個代表每間房屋金額的整數陣列 nums，請計算在不觸動警報的前提下，你最多能偷到多少錢。",
    examples: [
      "Input:  nums = [1,2,3,1]\nOutput: 4\nExplanation: 偷第 1 間（金額 1）和第 3 間（金額 3），總計 1 + 3 = 4。",
      "Input:  nums = [2,7,9,3,1]\nOutput: 12\nExplanation: 偷第 1、3、5 間，總計 2 + 9 + 1 = 12。"
    ],
    constraints: [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 400"
    ],
    hints: [
      { level: 1, type: "concept", message: "對每一間房子，你只有兩個選擇：偷或不偷。如果偷了這間，上一間就不能偷；如果不偷，就等於「到上一間為止」的最佳結果。" },
      { level: 2, type: "logic", message: "令 dp[i] 為考慮前 i 間房屋的最大金額。dp[i] = max(dp[i-1], dp[i-2] + nums[i])：不偷第 i 間就延續 dp[i-1]；偷第 i 間則加上 dp[i-2]。" },
      { level: 3, type: "code-hint", message: "dp[i] 只依賴前兩個值，所以只需要兩個變數（例如 prev2、prev1）滾動更新，空間 O(1)。注意 nums 只有一間房子的情況。" }
    ],
    starter: "def rob(nums):\n    # 回傳不觸發警報下的最大金額\n    pass\n",
    runner: {
      fn: "rob",
      cases: [
        { args: [[1,2,3,1]], expect: "4" },
        { args: [[2,7,9,3,1]], expect: "12" },
        { args: [[2,1,1,2]], expect: "4" },
        { args: [[5]], expect: "5" },
        { args: [[1,2]], expect: "2" },
        { args: [[0,0,0]], expect: "0" },
        { args: [[183,219,57,193,94,233,202,154,65,240,97,234,100,249,186,66,90,238,168,128,177,235,50,81,185,165,217,207,88,80,112,78,135,62,228,247,211]], expect: "3365" }
      ]
    }
  },
  {
    id: 213,
    title: "House Robber II",
    slug: "house-robber-ii",
    topic: "DP",
    diff: "Medium",
    description: "與 House Robber 相同，但這次所有房屋「圍成一個圓圈」，也就是第一間與最後一間房屋是相鄰的。相鄰房屋仍然裝有連動防盜系統，偷了兩間相鄰的房屋就會報警。給定代表每間房屋金額的整數陣列 nums，請回傳在不觸動警報的前提下，最多能偷到的金額。",
    examples: [
      "Input:  nums = [2,3,2]\nOutput: 3\nExplanation: 不能同時偷第 1 間與第 3 間（它們相鄰），最多只能偷第 2 間，金額 3。",
      "Input:  nums = [1,2,3,1]\nOutput: 4\nExplanation: 偷第 1 間與第 3 間，1 + 3 = 4。",
      "Input:  nums = [1,2,3]\nOutput: 3"
    ],
    constraints: [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 1000"
    ],
    hints: [
      { level: 1, type: "concept", message: "環形的麻煩在於首尾相鄰：第一間和最後一間不能同時偷。你能不能把「環」拆成兩個「直線」問題來處理？" },
      { level: 2, type: "logic", message: "分成兩種情況：①不偷最後一間（只考慮 nums[0..n-2]）；②不偷第一間（只考慮 nums[1..n-1]）。每種情況都是普通的 House Robber，答案取兩者較大者。" },
      { level: 3, type: "code-hint", message: "先把 House Robber 的解法寫成一個輔助函式 rob_line(arr)。主函式回傳 max(rob_line(nums[:-1]), rob_line(nums[1:]))。特別處理只有一間房的情況（這時兩個子陣列都是空的），直接回傳 nums[0]。" }
    ],
    starter: "def rob(nums):\n    # 房屋圍成圓圈，回傳最大金額\n    pass\n",
    runner: {
      fn: "rob",
      cases: [
        { args: [[2,3,2]], expect: "3" },
        { args: [[1,2,3,1]], expect: "4" },
        { args: [[1,2,3]], expect: "3" },
        { args: [[1]], expect: "1" },
        { args: [[2,1,1,2]], expect: "3" },
        { args: [[200,3,140,20,10]], expect: "340" },
        { args: [[0,0]], expect: "0" }
      ]
    }
  },
  {
    id: 91,
    title: "Decode Ways",
    slug: "decode-ways",
    topic: "DP",
    diff: "Medium",
    description: "一則只包含數字的訊息可以依照以下對應規則解碼成字母：'A' → \"1\"、'B' → \"2\"、…、'Z' → \"26\"。解碼時，要把字串切成若干段，每一段都必須能對應到一個字母（不能有前導 0，例如 \"06\" 不合法）。給定只包含數字的字串 s，請回傳「解碼方式的總數」。測資保證答案在 32 位元整數範圍內。",
    examples: [
      "Input:  s = \"12\"\nOutput: 2\nExplanation: 可以解碼成 \"AB\"（1 2）或 \"L\"（12）。",
      "Input:  s = \"226\"\nOutput: 3\nExplanation: 可以解碼成 \"BZ\"（2 26）、\"VF\"（22 6）或 \"BBF\"（2 2 6）。",
      "Input:  s = \"06\"\nOutput: 0\nExplanation: \"06\" 不能映射到 \"F\"，因為有前導 0；而 \"0\" 本身也無法解碼。"
    ],
    constraints: [
      "1 <= s.length <= 100",
      "s 只包含數字，且可能含有前導 0"
    ],
    hints: [
      { level: 1, type: "concept", message: "到達第 i 個字元時，最後一個字母可能是由「1 位數字」或「2 位數字」解碼而來。分別在什麼情況下合法？" },
      { level: 2, type: "logic", message: "令 dp[i] 為前 i 個字元的解碼方式數。若 s[i-1] 不是 '0'，則可以單獨解碼，加上 dp[i-1]；若 s[i-2:i] 介於 10 到 26，則可以兩位一起解碼，加上 dp[i-2]。dp[0] = 1（空字串視為 1 種方式）。" },
      { level: 3, type: "code-hint", message: "遇到 '0' 要特別小心：單獨的 '0' 不合法，它只能作為 \"10\" 或 \"20\" 的一部分。迴圈走過每個位置，兩個條件分別判斷再累加即可；也可以只用兩個變數滾動，空間 O(1)。" }
    ],
    starter: "def num_decodings(s):\n    # 回傳解碼方式總數\n    pass\n",
    runner: {
      fn: "num_decodings",
      cases: [
        { args: ["12"], expect: "2" },
        { args: ["226"], expect: "3" },
        { args: ["06"], expect: "0" },
        { args: ["10"], expect: "1" },
        { args: ["0"], expect: "0" },
        { args: ["2101"], expect: "1" },
        { args: ["11106"], expect: "2" },
        { args: ["27"], expect: "1" }
      ]
    }
  },
  {
    id: 62,
    title: "Unique Paths",
    slug: "unique-paths",
    topic: "DP",
    diff: "Medium",
    description: "一個機器人位於 m × n 網格的左上角（起點），它每一步只能「向右」或「向下」移動一格，目標是到達右下角。請問總共有多少種不同的路徑？",
    examples: [
      "Input:  m = 3, n = 7\nOutput: 28",
      "Input:  m = 3, n = 2\nOutput: 3\nExplanation: 從左上角出發，共有 3 種路徑：右→下→下、下→右→下、下→下→右。"
    ],
    constraints: [
      "1 <= m, n <= 100",
      "測資保證答案不超過 2 * 10^9"
    ],
    hints: [
      { level: 1, type: "concept", message: "要到達某個格子 (i, j)，上一步一定是從它的「上方」或「左方」走過來。" },
      { level: 2, type: "logic", message: "令 dp[i][j] 為到達 (i, j) 的路徑數，dp[i][j] = dp[i-1][j] + dp[i][j-1]。第一列與第一行的格子都只有一種走法（dp = 1）。" },
      { level: 3, type: "code-hint", message: "可以只用一維陣列滾動：row = [1] * n；對每一列（第 2 列起）：for j in 1..n-1：row[j] += row[j-1]。最後 row[n-1] 就是答案，空間 O(n)。進階：也可以用組合數 C(m+n-2, m-1) 直接計算。" }
    ],
    starter: "def unique_paths(m, n):\n    # 回傳從左上角走到右下角的不同路徑數\n    pass\n",
    runner: {
      fn: "unique_paths",
      cases: [
        { args: [3,7], expect: "28" },
        { args: [3,2], expect: "3" },
        { args: [1,1], expect: "1" },
        { args: [7,3], expect: "28" },
        { args: [3,3], expect: "6" },
        { args: [10,10], expect: "48620" },
        { args: [1,5], expect: "1" }
      ]
    }
  },
  {
    id: 55,
    title: "Jump Game",
    slug: "jump-game",
    topic: "DP",
    diff: "Medium",
    description: "給定一個非負整數陣列 nums，你一開始站在索引 0 的位置。nums[i] 代表你在該位置「最多」可以往前跳的距離。請判斷你是否能夠到達最後一個索引。",
    examples: [
      "Input:  nums = [2,3,1,1,4]\nOutput: true\nExplanation: 從索引 0 跳 1 步到索引 1，再跳 3 步到達最後一個索引。",
      "Input:  nums = [3,2,1,0,4]\nOutput: false\nExplanation: 無論怎麼跳，最終都會停在索引 3，而它的最大跳躍距離是 0，無法繼續前進。"
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 10^5"
    ],
    hints: [
      { level: 1, type: "concept", message: "不需要真的模擬每一種跳法。換個角度：到目前為止，你「最遠」能到達哪個位置？" },
      { level: 2, type: "logic", message: "走訪陣列時，維護一個變數 farthest，表示目前能到達的最遠索引。如果走到某個索引 i 時，i > farthest，代表你根本到不了這裡，答案是 false。否則用 i + nums[i] 更新 farthest。" },
      { level: 3, type: "code-hint", message: "貪心解：for i in range(n)：若 i > farthest 回傳 False；farthest = max(farthest, i + nums[i])；若 farthest >= n-1 可以提前回傳 True。時間 O(n)、空間 O(1)。也可以用 DP 或由後往前推（goal 往左移）來思考。" }
    ],
    starter: "def can_jump(nums):\n    # 回傳是否能到達最後一個索引\n    pass\n",
    runner: {
      fn: "can_jump",
      cases: [
        { args: [[2,3,1,1,4]], expect: "true" },
        { args: [[3,2,1,0,4]], expect: "false" },
        { args: [[0]], expect: "true" },
        { args: [[0,1]], expect: "false" },
        { args: [[2,0,0]], expect: "true" },
        { args: [[1,1,0,1]], expect: "false" }
      ]
    }
  },
  // --- Graph (8) ---
  {
    id: 133,
    title: "Clone Graph",
    slug: "clone-graph",
    topic: "Graph",
    diff: "Medium",
    description: "給定一個連通無向圖中某個節點的參考，請回傳這張圖的「深拷貝（deep copy）」。圖中每個節點都包含一個值 val（int）與一個鄰居列表 neighbors（list[Node]）。\n\n【本站格式】圖以「鄰接表」表示：adjList[i] 是節點 i + 1（節點的值等於索引 + 1）的所有鄰居的值。你收到的是節點 1 的參考（空圖時為 None），Node 類別已內建（欄位 val、neighbors）。請回傳「複製後」圖中節點 1 的參考。系統會檢查：複製圖的結構與原圖相同，且不含任何原圖的節點物件。",
    examples: [
      "Input:  adjList = [[2,4],[1,3],[2,4],[1,3]]\nOutput: [[2,4],[1,3],[2,4],[1,3]]\nExplanation: 圖有 4 個節點：1 的鄰居是 2、4；2 的鄰居是 1、3；3 的鄰居是 2、4；4 的鄰居是 1、3。",
      "Input:  adjList = [[]]\nOutput: [[]]\nExplanation: 只有一個沒有鄰居的節點。",
      "Input:  adjList = []\nOutput: []\nExplanation: 空圖。"
    ],
    constraints: [
      "節點數量範圍是 [0, 100]",
      "1 <= Node.val <= 100",
      "每個節點的值互不相同",
      "圖中沒有重複的邊與自環",
      "圖是連通的，所有節點都可以從給定的節點到達"
    ],
    hints: [
      { level: 1, type: "concept", message: "複製圖的難點是：節點之間會互相指向，甚至形成環。如果不記錄「哪些節點已經複製過」，你會無限遞迴下去，或把同一個節點複製成好幾份。" },
      { level: 2, type: "logic", message: "用一個 Hash Map 記錄「原節點 → 複製節點」。走訪圖（DFS 或 BFS）時：遇到沒複製過的節點就建立它的複本並存入 Map；然後對它的每個鄰居，取得（或建立）鄰居的複本，並加入到目前複本的 neighbors 中。" },
      { level: 3, type: "code-hint", message: "DFS 版：def clone(node)：若 node 在 map 中直接回傳 map[node]；否則 copy = Node(node.val)，先存入 map（一定要在遞迴前存入，才能處理環），再 for nb in node.neighbors: copy.neighbors.append(clone(nb))，回傳 copy。主函式先處理 node 為 None 的情況。時間 O(V + E)。" }
    ],
    starter: "# Node 已由系統提供：Node(val, neighbors)\ndef clone_graph(node):\n    # 回傳深拷貝後的節點 1（空圖回傳 None）\n    pass\n",
    runner: {
      fn: "clone_graph",
      types: {"ret":"graph"},
      expr: "_b77_clone_check(clone_graph, raw[0])",
      cases: [
        { args: [[[2,4],[1,3],[2,4],[1,3]]], expect: "[[2,4],[1,3],[2,4],[1,3]]" },
        { args: [[[]]], expect: "[[]]" },
        { args: [[]], expect: "[]" },
        { args: [[[2],[1]]], expect: "[[2],[1]]" },
        { args: [[[2,3],[1,3],[1,2]]], expect: "[[2,3],[1,3],[1,2]]" },
        { args: [[[2,3,4],[1],[1],[1]]], expect: "[[2,3,4],[1],[1],[1]]" }
      ]
    }
  },
  {
    id: 207,
    title: "Course Schedule",
    slug: "course-schedule",
    topic: "Graph",
    diff: "Medium",
    description: "你總共需要修 numCourses 門課，課程編號為 0 到 numCourses - 1。給定一個先修課程陣列 prerequisites，其中 prerequisites[i] = [a_i, b_i] 表示「要修 a_i，必須先修完 b_i」。請判斷是否有可能修完所有課程。",
    examples: [
      "Input:  numCourses = 2, prerequisites = [[1,0]]\nOutput: true\nExplanation: 先修 0 再修 1。",
      "Input:  numCourses = 2, prerequisites = [[1,0],[0,1]]\nOutput: false\nExplanation: 0 與 1 互為先修條件，形成循環，不可能修完。"
    ],
    constraints: [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000",
      "prerequisites[i].length == 2",
      "0 <= a_i, b_i < numCourses",
      "prerequisites[i] 中的所有課程對互不相同"
    ],
    hints: [
      { level: 1, type: "concept", message: "把課程當成「節點」、先修關係當成「有向邊」（b → a）。「能不能修完所有課」等價於這張有向圖裡有沒有「環」。" },
      { level: 2, type: "logic", message: "用拓撲排序（Kahn's algorithm）：計算每個節點的入度，把入度為 0 的課程（沒有先修限制）放進佇列；每處理一門課，就把它指向的課程入度減 1，減到 0 就加入佇列。最後處理過的課程數量若等於 numCourses，就沒有環。" },
      { level: 3, type: "code-hint", message: "建立鄰接表 adj[b].append(a) 與 indegree[a] += 1。BFS 過程中計數已完成的課程。若有環，環上的節點入度永遠不會變成 0，所以計數會少於 numCourses。也可以用 DFS 搭配三種狀態（未訪問／訪問中／已完成）偵測環。時間 O(V + E)。" }
    ],
    starter: "def can_finish(num_courses, prerequisites):\n    # 回傳是否能修完所有課程\n    pass\n",
    runner: {
      fn: "can_finish",
      cases: [
        { args: [2,[[1,0]]], expect: "true" },
        { args: [2,[[1,0],[0,1]]], expect: "false" },
        { args: [1,[]], expect: "true" },
        { args: [3,[[1,0],[2,1]]], expect: "true" },
        { args: [3,[[1,0],[2,1],[0,2]]], expect: "false" },
        { args: [4,[[1,0],[2,0],[3,1],[3,2]]], expect: "true" },
        { args: [5,[[1,4],[2,4],[3,1],[3,2]]], expect: "true" }
      ]
    }
  },
  {
    id: 417,
    title: "Pacific Atlantic Water Flow",
    slug: "pacific-atlantic-water-flow",
    topic: "Graph",
    diff: "Medium",
    description: "有一座 m × n 的長方形島嶼，左邊與上邊緊鄰「太平洋」，右邊與下邊緊鄰「大西洋」。給定一個 m × n 的整數矩陣 heights，heights[r][c] 代表座標 (r, c) 的海拔高度。雨水可以從一個格子流向「上、下、左、右」相鄰且「海拔小於或等於」目前格子的格子，而在靠近海洋的邊緣格子，水可以直接流入海洋。請找出所有「雨水既可以流到太平洋、也可以流到大西洋」的格子座標 [r, c]。\n\n【本站判題規則】請依 (r, c) 由小到大（先比 r、再比 c）排序後回傳。",
    examples: [
      "Input:  heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]\nOutput: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
      "Input:  heights = [[1]]\nOutput: [[0,0]]"
    ],
    constraints: [
      "m == heights.length，n == heights[r].length",
      "1 <= m, n <= 200",
      "0 <= heights[r][c] <= 10^5"
    ],
    hints: [
      { level: 1, type: "concept", message: "如果從每個格子出發去看能不能流到兩個海洋，會重複走很多路。換個方向思考：從「海洋」往內陸逆流而上，能走到哪些格子？" },
      { level: 2, type: "logic", message: "分別從太平洋邊界（上邊與左邊）與大西洋邊界（下邊與右邊）出發做 DFS／BFS，但移動條件反過來：只能走到「海拔大於或等於目前格子」的鄰居（因為水是從高往低流）。得到兩個可達集合。" },
      { level: 3, type: "code-hint", message: "答案是兩個集合的「交集」。實作：pacific = reach(上邊與左邊所有格子)、atlantic = reach(下邊與右邊所有格子)；最後取 pacific ∩ atlantic 並依 (r, c) 排序輸出。時間 O(m × n)。" }
    ],
    starter: "def pacific_atlantic(heights):\n    # 回傳可同時流到兩個海洋的座標 [r, c]，依 (r, c) 由小到大排序\n    pass\n",
    runner: {
      fn: "pacific_atlantic",
      cases: [
        { args: [[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]], expect: "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]" },
        { args: [[[1]]], expect: "[[0,0]]" },
        { args: [[[1,2,3],[8,9,4],[7,6,5]]], expect: "[[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]" },
        { args: [[[2,1],[1,2]]], expect: "[[0,0],[0,1],[1,0],[1,1]]" },
        { args: [[[3,3,3],[3,1,3],[0,2,4]]], expect: "[[0,0],[0,1],[0,2],[1,0],[1,2],[2,0],[2,1],[2,2]]" },
        { args: [[[1,1],[1,1]]], expect: "[[0,0],[0,1],[1,0],[1,1]]" }
      ]
    }
  },
  {
    id: 200,
    title: "Number of Islands",
    slug: "number-of-islands",
    topic: "Graph",
    diff: "Medium",
    description: "給定一個由 '1'（陸地）和 '0'（水）組成的 m × n 二維網格 grid，請計算島嶼的數量。島嶼由水平或垂直方向相鄰的陸地連接而成，並且被水包圍。你可以假設網格的四個邊緣之外都是水。",
    examples: [
      "Input:  grid = [[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]\nOutput: 1",
      "Input:  grid = [[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]\nOutput: 3"
    ],
    constraints: [
      "m == grid.length，n == grid[i].length",
      "1 <= m, n <= 300",
      "grid[i][j] 為 '0' 或 '1'（字元，不是數字）"
    ],
    hints: [
      { level: 1, type: "concept", message: "每個島嶼就是一個「相連的陸地區塊」。如果你找到一塊陸地，要怎麼確保同一座島不會被重複計算？" },
      { level: 2, type: "logic", message: "掃描整個網格；遇到沒走過的 '1' 時，島嶼數 +1，並用 DFS 或 BFS 把「與它相連的所有陸地」都標記為已訪問（例如改成 '0'）。這樣同一座島之後就不會再被數到。" },
      { level: 3, type: "code-hint", message: "DFS(i, j)：若超出邊界或該格不是 '1' 就返回；否則先把它設為 '0'（沉島），再遞迴處理上下左右四個鄰居。主迴圈中每次呼叫 DFS 前計數 +1。時間 O(m × n)。若擔心遞迴深度，可以改用顯式堆疊或 BFS。" }
    ],
    starter: "def num_islands(grid):\n    # grid 的元素是字元 \"1\" 或 \"0\"，回傳島嶼數量\n    pass\n",
    runner: {
      fn: "num_islands",
      cases: [
        { args: [[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]], expect: "1" },
        { args: [[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]], expect: "3" },
        { args: [[["0"]]], expect: "0" },
        { args: [[["1"]]], expect: "1" },
        { args: [[["1","0","1","0","1"]]], expect: "3" },
        { args: [[["1","0","1"],["0","1","0"],["1","0","1"]]], expect: "5" }
      ]
    }
  },
  {
    id: 128,
    title: "Longest Consecutive Sequence",
    slug: "longest-consecutive-sequence",
    topic: "Graph",
    diff: "Medium",
    description: "給定一個未排序的整數陣列 nums，請回傳「數值連續」的最長序列長度（序列中的元素在陣列裡不需要相鄰）。你必須設計出時間複雜度為 O(n) 的演算法。",
    examples: [
      "Input:  nums = [100,4,200,1,3,2]\nOutput: 4\nExplanation: 最長的連續序列是 [1,2,3,4]，長度為 4。",
      "Input:  nums = [0,3,7,2,5,8,4,6,0,1]\nOutput: 9\nExplanation: 0 到 8 共 9 個連續數字。"
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    hints: [
      { level: 1, type: "concept", message: "排序可以解，但是是 O(n log n)。要 O(n) 的話，需要能夠「O(1) 查詢某個數字是否存在」。" },
      { level: 2, type: "logic", message: "把所有數字放進 Set。關鍵觀察：只有「序列的起點」才值得往後數——也就是 x - 1 不在 Set 中的數字 x。對每個起點，持續檢查 x+1、x+2… 是否存在，統計長度。" },
      { level: 3, type: "code-hint", message: "for x in set(nums)：若 x - 1 in set 就跳過；否則 y = x，while y + 1 in set：y += 1；長度 = y − x + 1，更新最大值。因為每個數字只會被某個序列「走過」一次，總時間是 O(n)。" }
    ],
    starter: "def longest_consecutive(nums):\n    # 回傳最長連續序列長度，需 O(n)\n    pass\n",
    runner: {
      fn: "longest_consecutive",
      cases: [
        { args: [[100,4,200,1,3,2]], expect: "4" },
        { args: [[0,3,7,2,5,8,4,6,0,1]], expect: "9" },
        { args: [[]], expect: "0" },
        { args: [[1]], expect: "1" },
        { args: [[1,2,0,1]], expect: "3" },
        { args: [[9,1,4,7,3,-1,0,5,8,-1,6]], expect: "7" },
        { args: [[10,5,12,3,55,30,4,11,2]], expect: "4" }
      ]
    }
  },
  {
    id: 269,
    title: "Alien Dictionary",
    slug: "alien-dictionary",
    topic: "Graph",
    diff: "Hard",
    description: "有一種使用英文小寫字母、但字母順序未知的外星語言。給定一個字串陣列 words，它是這個語言的字典中的單字，並且已經依這個語言的字母順序（由小到大）排序。請推導出這個語言中字母的順序，並以字串形式回傳。如果順序不合法（存在矛盾），回傳 \"\"。\n\n字串 s 小於字串 t 的判定：從左邊第一個不同的字元開始比較；如果沒有不同的字元，則較短的字串較小。因此若較長的單字出現在以它為前綴的較短單字「之前」，順序就是不合法的。\n\n【本站判題規則】合法的字母順序可能不只一種。請回傳「字典序最小」的那一種（也就是每一步在所有可選的字母中，挑出字母最小的）；順序只需包含 words 中出現過的字母。",
    examples: [
      "Input:  words = [\"wrt\",\"wrf\",\"er\",\"ett\",\"rftt\"]\nOutput: \"wertf\"",
      "Input:  words = [\"z\",\"x\"]\nOutput: \"zx\"",
      "Input:  words = [\"z\",\"x\",\"z\"]\nOutput: \"\"\nExplanation: z < x 且 x < z，互相矛盾。"
    ],
    constraints: [
      "1 <= words.length <= 100",
      "1 <= words[i].length <= 100",
      "words[i] 只包含小寫英文字母"
    ],
    hints: [
      { level: 1, type: "concept", message: "相鄰兩個單字能告訴你什麼？只要找到它們「第一個不同的字元」，就得到一條順序規則：前者的字元 < 後者的字元。這些規則的集合，就像一張有向圖。" },
      { level: 2, type: "logic", message: "把每個出現過的字母當成節點，每條順序規則 a < b 當成一條邊 a → b，然後對這張圖做拓撲排序（Kahn 演算法）。如果排序結果沒有包含所有字母，代表圖裡有環，順序矛盾，回傳 \"\"。" },
      { level: 3, type: "code-hint", message: "建圖時只比較「相鄰」的單字。特別注意：若前一個單字比後一個長、而且後一個單字是前一個的前綴（例如 [\"abc\",\"ab\"]），直接回傳 \"\"。為了符合本站「字典序最小」的規則，Kahn 演算法中不要用一般佇列，改用最小堆（heapq）每次取出入度為 0 的最小字母。時間 O(總字元數 + 字母數 + 邊數)。" }
    ],
    starter: "def alien_order(words):\n    # 回傳字母順序（字典序最小的合法順序）；矛盾則回傳 \"\"\n    pass\n",
    runner: {
      fn: "alien_order",
      cases: [
        { args: [["wrt","wrf","er","ett","rftt"]], expect: "\"wertf\"" },
        { args: [["z","x"]], expect: "\"zx\"" },
        { args: [["z","x","z"]], expect: "\"\"" },
        { args: [["abc","ab"]], expect: "\"\"" },
        { args: [["ab","ac"]], expect: "\"abc\"" },
        { args: [["za","zb","ca","cb"]], expect: "\"abzc\"" },
        { args: [["a"]], expect: "\"a\"" }
      ]
    }
  },
  {
    id: 261,
    title: "Graph Valid Tree",
    slug: "graph-valid-tree",
    topic: "Graph",
    diff: "Medium",
    description: "給定 n 個節點（編號 0 到 n - 1）和一個無向邊的列表 edges（每個元素是一對節點 [a, b]），請判斷這些邊是否能構成一棵有效的樹。樹的條件：所有節點彼此連通，且不含任何環。",
    examples: [
      "Input:  n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]\nOutput: true",
      "Input:  n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]\nOutput: false\nExplanation: 1-2-3 形成了一個環。"
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000",
      "edges[i].length == 2",
      "0 <= a_i, b_i < n，a_i != b_i",
      "沒有重複的邊"
    ],
    hints: [
      { level: 1, type: "concept", message: "一棵有 n 個節點的樹，有一個很強的性質：恰好有幾條邊？這個性質可以先排除掉很多情況。" },
      { level: 2, type: "logic", message: "樹 = 「連通」+「無環」，且邊數恰為 n − 1。所以先檢查 len(edges) == n − 1；若成立，只要再驗證其中一項（無環，或全部連通）即可，另一項會自動成立。" },
      { level: 3, type: "code-hint", message: "用並查集（Union-Find）：對每條邊 (a, b)，若兩端已在同一個集合，代表加入這條邊會形成環，回傳 False；否則合併。邊數檢查通過且全部合併成功，就是一棵樹。也可以用 DFS／BFS 從節點 0 出發，檢查是否能走到全部 n 個節點。" }
    ],
    starter: "def valid_tree(n, edges):\n    # 回傳這些邊是否構成一棵有效的樹\n    pass\n",
    runner: {
      fn: "valid_tree",
      cases: [
        { args: [5,[[0,1],[0,2],[0,3],[1,4]]], expect: "true" },
        { args: [5,[[0,1],[1,2],[2,3],[1,3],[1,4]]], expect: "false" },
        { args: [1,[]], expect: "true" },
        { args: [2,[]], expect: "false" },
        { args: [4,[[0,1],[2,3]]], expect: "false" },
        { args: [3,[[0,1],[1,2]]], expect: "true" },
        { args: [4,[[0,1],[1,2],[2,0]]], expect: "false" }
      ]
    }
  },
  {
    id: 323,
    title: "Number of Connected Components in an Undirected Graph",
    slug: "number-of-connected-components-in-an-undirected-graph",
    topic: "Graph",
    diff: "Medium",
    description: "給定 n 個節點（編號 0 到 n - 1）和一個無向邊的列表 edges（每個元素是一對節點 [a, b]），請回傳這張圖中「連通分量」的數量。",
    examples: [
      "Input:  n = 5, edges = [[0,1],[1,2],[3,4]]\nOutput: 2\nExplanation: {0,1,2} 與 {3,4} 是兩個連通分量。",
      "Input:  n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]\nOutput: 1"
    ],
    constraints: [
      "1 <= n <= 2000",
      "1 <= edges.length <= 5000",
      "edges[i].length == 2",
      "0 <= a_i <= b_i < n",
      "a_i != b_i",
      "沒有重複的邊"
    ],
    hints: [
      { level: 1, type: "concept", message: "一個連通分量就是「彼此之間可以互相到達」的一群節點。要怎麼把同一群的節點歸在一起？" },
      { level: 2, type: "logic", message: "兩種經典做法：①DFS／BFS——對每個還沒訪問過的節點啟動一次搜尋，把能走到的節點都標記為已訪問，每啟動一次就多了一個連通分量。②並查集——一開始有 n 個分量，每成功合併一次兩個不同集合，分量數減 1。" },
      { level: 3, type: "code-hint", message: "並查集版本：parent 陣列初始 parent[i] = i，count = n。對每條邊 (a, b)：找到兩端的根，若不同就合併並 count -= 1。find 時使用路徑壓縮可以加速。最後 count 即答案。時間約 O((V + E) α(V))。" }
    ],
    starter: "def count_components(n, edges):\n    # 回傳連通分量的數量\n    pass\n",
    runner: {
      fn: "count_components",
      cases: [
        { args: [5,[[0,1],[1,2],[3,4]]], expect: "2" },
        { args: [5,[[0,1],[1,2],[2,3],[3,4]]], expect: "1" },
        { args: [1,[]], expect: "1" },
        { args: [4,[]], expect: "4" },
        { args: [6,[[0,1],[2,3],[4,5]]], expect: "3" },
        { args: [4,[[0,1],[1,2],[2,0]]], expect: "2" }
      ]
    }
  },
  // --- Interval (5) ---
  {
    id: 57,
    title: "Insert Interval",
    slug: "insert-interval",
    topic: "Interval",
    diff: "Medium",
    description: "給定一個「不重疊」且依起點由小到大排序的區間陣列 intervals，其中 intervals[i] = [start_i, end_i]，以及一個新的區間 newInterval = [start, end]。請把 newInterval 插入 intervals，使結果仍然依起點排序且互不重疊（必要時需要合併重疊的區間），並回傳結果。注意：端點相接（如 [1,3] 與 [3,5]）也視為重疊。",
    examples: [
      "Input:  intervals = [[1,3],[6,9]], newInterval = [2,5]\nOutput: [[1,5],[6,9]]",
      "Input:  intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]\nOutput: [[1,2],[3,10],[12,16]]\nExplanation: [4,8] 與 [3,5]、[6,7]、[8,10] 重疊，合併成 [3,10]。"
    ],
    constraints: [
      "0 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= start_i <= end_i <= 10^5",
      "intervals 依 start_i 由小到大排序且互不重疊",
      "newInterval.length == 2，0 <= start <= end <= 10^5"
    ],
    hints: [
      { level: 1, type: "concept", message: "因為 intervals 已經排序且不重疊，每個區間與新區間的關係只有三種：完全在新區間左邊、與新區間重疊、完全在新區間右邊。" },
      { level: 2, type: "logic", message: "分三階段掃描一遍：①把所有「結尾 < 新區間起點」的區間直接放進結果；②對所有與新區間重疊的區間，不斷更新新區間為「起點取小、終點取大」；③把合併後的新區間放進去，再接上剩下「起點 > 新區間終點」的區間。" },
      { level: 3, type: "code-hint", message: "用索引 i 依序走：while i < n and intervals[i][1] < new[0]；接著 while i < n and intervals[i][0] <= new[1] 時合併；最後把剩下的區間接上。時間 O(n)、空間 O(n)（輸出）。" }
    ],
    starter: "def insert(intervals, new_interval):\n    # 回傳插入並合併後的區間列表\n    pass\n",
    runner: {
      fn: "insert",
      cases: [
        { args: [[[1,3],[6,9]],[2,5]], expect: "[[1,5],[6,9]]" },
        { args: [[[1,2],[3,5],[6,7],[8,10],[12,16]],[4,8]], expect: "[[1,2],[3,10],[12,16]]" },
        { args: [[],[5,7]], expect: "[[5,7]]" },
        { args: [[[1,5]],[2,3]], expect: "[[1,5]]" },
        { args: [[[1,5]],[6,8]], expect: "[[1,5],[6,8]]" },
        { args: [[[3,5],[12,15]],[6,6]], expect: "[[3,5],[6,6],[12,15]]" },
        { args: [[[1,5]],[0,0]], expect: "[[0,0],[1,5]]" }
      ]
    }
  },
  {
    id: 56,
    title: "Merge Intervals",
    slug: "merge-intervals",
    topic: "Interval",
    diff: "Medium",
    description: "給定一個區間陣列 intervals，其中 intervals[i] = [start_i, end_i]。請合併所有重疊的區間，並回傳一個「互不重疊」且剛好涵蓋輸入中所有區間的陣列。結果請依起點由小到大排序。端點相接（如 [1,4] 與 [4,5]）視為重疊。",
    examples: [
      "Input:  intervals = [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]\nExplanation: [1,3] 與 [2,6] 重疊，合併為 [1,6]。",
      "Input:  intervals = [[1,4],[4,5]]\nOutput: [[1,5]]\nExplanation: 端點相接視為重疊。"
    ],
    constraints: [
      "1 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= start_i <= end_i <= 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "如果區間是亂序的，要判斷誰和誰重疊會很麻煩。先想：把區間依「起點」排序之後，會重疊的區間有什麼特性？" },
      { level: 2, type: "logic", message: "排序後，只要把每個區間與「結果中最後一個區間」比較就好：如果目前區間的起點 <= 最後一個區間的終點，兩者重疊，合併（終點取較大者）；否則直接新增一個區間。" },
      { level: 3, type: "code-hint", message: "先 intervals.sort(key=lambda x: x[0])。結果 merged 從第一個區間開始。對後續每個 [s, e]：若 s <= merged[-1][1]，更新 merged[-1][1] = max(merged[-1][1], e)；否則 merged.append([s, e])。時間 O(n log n)（排序主導）。" }
    ],
    starter: "def merge(intervals):\n    # 回傳合併後依起點排序的區間列表\n    pass\n",
    runner: {
      fn: "merge",
      cases: [
        { args: [[[1,3],[2,6],[8,10],[15,18]]], expect: "[[1,6],[8,10],[15,18]]" },
        { args: [[[1,4],[4,5]]], expect: "[[1,5]]" },
        { args: [[[1,4],[0,4]]], expect: "[[0,4]]" },
        { args: [[[1,4],[2,3]]], expect: "[[1,4]]" },
        { args: [[[5,6],[1,2],[3,4]]], expect: "[[1,2],[3,4],[5,6]]" },
        { args: [[[2,3],[4,5],[6,7],[8,9],[1,10]]], expect: "[[1,10]]" },
        { args: [[[1,4],[0,0]]], expect: "[[0,0],[1,4]]" }
      ]
    }
  },
  {
    id: 435,
    title: "Non-overlapping Intervals",
    slug: "non-overlapping-intervals",
    topic: "Interval",
    diff: "Medium",
    description: "給定一個區間陣列 intervals，其中 intervals[i] = [start_i, end_i]。請回傳「最少需要移除幾個區間」，才能讓剩下的區間互不重疊。注意：端點相接（如 [1,2] 與 [2,3]）不算重疊。",
    examples: [
      "Input:  intervals = [[1,2],[2,3],[3,4],[1,3]]\nOutput: 1\nExplanation: 移除 [1,3] 後，其餘區間互不重疊。",
      "Input:  intervals = [[1,2],[1,2],[1,2]]\nOutput: 2\nExplanation: 需要移除兩個 [1,2]。",
      "Input:  intervals = [[1,2],[2,3]]\nOutput: 0\nExplanation: 已經沒有重疊。"
    ],
    constraints: [
      "1 <= intervals.length <= 10^5",
      "intervals[i].length == 2",
      "-5 * 10^4 <= start_i < end_i <= 5 * 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "「最少移除」等價於「最多保留」：找出最多個互不重疊的區間，答案就是 總數 − 最多保留數。這跟活動選擇（activity selection）問題一模一樣。" },
      { level: 2, type: "logic", message: "貪心策略：依「結束時間」由小到大排序，優先保留結束得最早的區間，因為它留給後面區間的空間最大。只要下一個區間的起點 >= 目前保留區間的終點，就能保留。" },
      { level: 3, type: "code-hint", message: "排序後維護 end（上一個保留區間的終點）。對每個區間：若 start >= end，保留它並更新 end = 該區間終點；否則視為重疊，移除計數 +1。時間 O(n log n)。" }
    ],
    starter: "def erase_overlap_intervals(intervals):\n    # 回傳最少需要移除的區間數\n    pass\n",
    runner: {
      fn: "erase_overlap_intervals",
      cases: [
        { args: [[[1,2],[2,3],[3,4],[1,3]]], expect: "1" },
        { args: [[[1,2],[1,2],[1,2]]], expect: "2" },
        { args: [[[1,2],[2,3]]], expect: "0" },
        { args: [[[1,100],[11,22],[1,11],[2,12]]], expect: "2" },
        { args: [[[0,2],[1,3],[2,4],[3,5],[4,6]]], expect: "2" },
        { args: [[[1,2]]], expect: "0" }
      ]
    }
  },
  {
    id: 252,
    title: "Meeting Rooms",
    slug: "meeting-rooms",
    topic: "Interval",
    diff: "Easy",
    description: "給定一個會議時間區間陣列 intervals，其中 intervals[i] = [start_i, end_i]，請判斷一個人是否能夠參加所有會議（也就是任兩場會議的時間都不重疊）。一場會議結束的時間等於另一場開始的時間，不算衝突。",
    examples: [
      "Input:  intervals = [[0,30],[5,10],[15,20]]\nOutput: false\nExplanation: [0,30] 與 [5,10] 時間重疊。",
      "Input:  intervals = [[7,10],[2,4]]\nOutput: true"
    ],
    constraints: [
      "0 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= start_i < end_i <= 10^6"
    ],
    hints: [
      { level: 1, type: "concept", message: "如果會議是照開始時間排好序的，那兩場會議會不會衝突，只需要看「相鄰的兩場」就夠了。為什麼？" },
      { level: 2, type: "logic", message: "依起點排序後，掃描相鄰會議：若 intervals[i].start < intervals[i-1].end，代表前一場還沒結束下一場就開始，直接回傳 false。全部檢查完都沒衝突就回傳 true。" },
      { level: 3, type: "code-hint", message: "intervals.sort()；for i in range(1, n)：if intervals[i][0] < intervals[i-1][1]: return False。注意相等不算衝突，所以用「小於」判斷。時間 O(n log n)。" }
    ],
    starter: "def can_attend_meetings(intervals):\n    # 回傳是否能參加所有會議\n    pass\n",
    runner: {
      fn: "can_attend_meetings",
      cases: [
        { args: [[[0,30],[5,10],[15,20]]], expect: "false" },
        { args: [[[7,10],[2,4]]], expect: "true" },
        { args: [[]], expect: "true" },
        { args: [[[1,5],[5,8]]], expect: "true" },
        { args: [[[1,5],[4,8]]], expect: "false" },
        { args: [[[9,10],[4,9],[4,17]]], expect: "false" }
      ]
    }
  },
  {
    id: 253,
    title: "Meeting Rooms II",
    slug: "meeting-rooms-ii",
    topic: "Interval",
    diff: "Medium",
    description: "給定一個會議時間區間陣列 intervals，其中 intervals[i] = [start_i, end_i]，請回傳「至少需要多少間會議室」才能讓所有會議順利進行。一場會議結束的時間等於另一場開始的時間時，可以共用同一間會議室。",
    examples: [
      "Input:  intervals = [[0,30],[5,10],[15,20]]\nOutput: 2\nExplanation: [0,30] 與其他兩場重疊，所以至少要 2 間。",
      "Input:  intervals = [[7,10],[2,4]]\nOutput: 1"
    ],
    constraints: [
      "1 <= intervals.length <= 10^4",
      "0 <= start_i < end_i <= 10^6"
    ],
    hints: [
      { level: 1, type: "concept", message: "換個角度：會議室的需求量，等於「同一個時間點上同時進行的會議數量」的最大值。" },
      { level: 2, type: "logic", message: "把所有會議拆成「開始」與「結束」兩種事件，依時間排序後掃描：遇到開始就 +1，遇到結束就 −1，過程中的最大值就是答案。注意同一時間點要先處理「結束」，再處理「開始」。" },
      { level: 3, type: "code-hint", message: "另一種做法：把起點和終點分別排序成兩個陣列，用雙指針掃描——若下一個開始時間 < 目前最早的結束時間，就需要新增一間房（rooms += 1）；否則可以重用一間房（結束指針前進）。也可以用最小堆（heap）記錄各會議室的結束時間。時間 O(n log n)。" }
    ],
    starter: "def min_meeting_rooms(intervals):\n    # 回傳需要的最少會議室數量\n    pass\n",
    runner: {
      fn: "min_meeting_rooms",
      cases: [
        { args: [[[0,30],[5,10],[15,20]]], expect: "2" },
        { args: [[[7,10],[2,4]]], expect: "1" },
        { args: [[[1,5],[5,10]]], expect: "1" },
        { args: [[[1,10],[2,7],[3,19],[8,12],[10,20],[11,30]]], expect: "4" },
        { args: [[[1,2],[1,2],[1,2]]], expect: "3" },
        { args: [[[1,100]]], expect: "1" }
      ]
    }
  },
  // --- Linked List (6) ---
  {
    id: 206,
    title: "Reverse Linked List",
    slug: "reverse-linked-list",
    topic: "Linked List",
    diff: "Easy",
    description: "給定一個單向鏈結串列的頭節點 head，請將串列反轉，並回傳反轉後的頭節點。\n\n【本站格式】鏈結串列以陣列表示（空串列為 []）。系統會在呼叫你的函式前，把陣列轉成 ListNode 串列（欄位 val、next，已內建，不需自行定義）；你回傳 ListNode 後，系統會自動轉回陣列比對。",
    examples: [
      "Input:  head = [1,2,3,4,5]\nOutput: [5,4,3,2,1]",
      "Input:  head = [1,2]\nOutput: [2,1]",
      "Input:  head = []\nOutput: []"
    ],
    constraints: [
      "串列的節點數量範圍是 [0, 5000]",
      "-5000 <= Node.val <= 5000",
      "進階：試著同時寫出迭代與遞迴兩種版本。"
    ],
    hints: [
      { level: 1, type: "concept", message: "要反轉一條鏈，每個節點的 next 指標都要「掉頭」指向前一個節點。問題是：一旦你改掉了 next，後面的節點該怎麼找回來？" },
      { level: 2, type: "logic", message: "走訪時用三個指標：prev（已反轉部分的頭，初始為 None）、curr（目前節點）、nxt（先暫存 curr.next）。每一步把 curr.next 指向 prev，然後 prev、curr 一起前進一格。" },
      { level: 3, type: "code-hint", message: "while curr：nxt = curr.next；curr.next = prev；prev = curr；curr = nxt。迴圈結束時 prev 就是新的頭節點。時間 O(n)、空間 O(1)。遞迴版本則是先反轉 head.next 之後的部分，再讓 head.next.next = head 並把 head.next 設為 None。" }
    ],
    starter: "# ListNode 已由系統提供：ListNode(val, next)\ndef reverse_list(head):\n    # 回傳反轉後的頭節點\n    pass\n",
    runner: {
      fn: "reverse_list",
      types: {"args":["list"],"ret":"list"},
      cases: [
        { args: [[1,2,3,4,5]], expect: "[5,4,3,2,1]" },
        { args: [[1,2]], expect: "[2,1]" },
        { args: [[]], expect: "[]" },
        { args: [[1]], expect: "[1]" },
        { args: [[1,2,3]], expect: "[3,2,1]" }
      ]
    }
  },
  {
    id: 141,
    title: "Linked List Cycle",
    slug: "linked-list-cycle",
    topic: "Linked List",
    diff: "Easy",
    description: "給定一個鏈結串列的頭節點 head，請判斷串列中是否有環。如果串列中存在某個節點，可以透過連續追蹤 next 指標再次到達，則表示有環。如果有環回傳 true，否則回傳 false。\n\n【本站格式】測資以 {\"vals\": [...], \"pos\": k} 表示：vals 是節點的值，pos 表示串列尾端節點的 next 指向索引 k 的節點（pos = -1 代表無環）。系統會依此建好串列（可能有環）再傳給你的函式，pos 不會傳給你。",
    examples: [
      "Input:  vals = [3,2,0,-4], pos = 1\nOutput: true\nExplanation: 尾端節點連回索引 1 的節點，形成一個環。",
      "Input:  vals = [1,2], pos = 0\nOutput: true",
      "Input:  vals = [1], pos = -1\nOutput: false"
    ],
    constraints: [
      "串列的節點數量範圍是 [0, 10^4]",
      "-10^5 <= Node.val <= 10^5",
      "進階：你能用 O(1)（常數）空間解決嗎？"
    ],
    hints: [
      { level: 1, type: "concept", message: "最直覺的做法是記錄「走過的節點」，如果又遇到同一個節點，就有環。這需要額外空間。有沒有不用額外空間的方法？想像兩個人在操場上跑步，速度不同。" },
      { level: 2, type: "logic", message: "快慢指標（Floyd 龜兔賽跑）：慢指標每次走 1 步，快指標每次走 2 步。如果有環，快指標最終一定會從後面追上慢指標；如果沒有環，快指標會先走到尾端（None）。" },
      { level: 3, type: "code-hint", message: "slow = fast = head；while fast and fast.next：slow = slow.next；fast = fast.next.next；若 slow is fast 回傳 True。迴圈結束代表走到尾端，回傳 False。注意比較的是「節點本身（is）」而不是節點的值。時間 O(n)、空間 O(1)。" }
    ],
    starter: "# ListNode 已由系統提供：ListNode(val, next)\ndef has_cycle(head):\n    # 回傳串列是否有環\n    pass\n",
    runner: {
      fn: "has_cycle",
      types: {"args":["cyclelist"]},
      cases: [
        { args: [{"vals":[3,2,0,-4],"pos":1}], expect: "true" },
        { args: [{"vals":[1,2],"pos":0}], expect: "true" },
        { args: [{"vals":[1],"pos":-1}], expect: "false" },
        { args: [{"vals":[],"pos":-1}], expect: "false" },
        { args: [{"vals":[1,2,3,4,5],"pos":-1}], expect: "false" },
        { args: [{"vals":[1,2,3,4,5],"pos":4}], expect: "true" },
        { args: [{"vals":[1],"pos":0}], expect: "true" }
      ]
    }
  },
  {
    id: 21,
    title: "Merge Two Sorted Lists",
    slug: "merge-two-sorted-lists",
    topic: "Linked List",
    diff: "Easy",
    description: "給定兩個已經由小到大排序的鏈結串列 list1 和 list2。請把它們合併成一個新的排序串列（透過拼接兩個串列的節點），並回傳合併後串列的頭節點。\n\n【本站格式】鏈結串列以陣列表示（空串列為 []）。系統會在呼叫你的函式前，把陣列轉成 ListNode 串列（欄位 val、next，已內建，不需自行定義）；你回傳 ListNode 後，系統會自動轉回陣列比對。",
    examples: [
      "Input:  list1 = [1,2,4], list2 = [1,3,4]\nOutput: [1,1,2,3,4,4]",
      "Input:  list1 = [], list2 = []\nOutput: []",
      "Input:  list1 = [], list2 = [0]\nOutput: [0]"
    ],
    constraints: [
      "兩個串列的節點數量範圍都是 [0, 50]",
      "-100 <= Node.val <= 100",
      "list1 與 list2 皆為非遞減排序"
    ],
    hints: [
      { level: 1, type: "concept", message: "這跟合併排序（merge sort）的「合併」步驟一模一樣：每次從兩條串列的頭部挑出較小的那個，接到結果後面。" },
      { level: 2, type: "logic", message: "使用一個「虛擬頭節點」（dummy）簡化邊界處理，再用一個 tail 指標代表結果串列的尾端。比較兩個串列目前的節點值，把較小者接到 tail.next，並讓該串列前進一格。" },
      { level: 3, type: "code-hint", message: "while list1 and list2：比較 list1.val 與 list2.val，較小者接到 tail 後，tail 前進。迴圈結束時至多有一條串列還有剩，直接 tail.next = list1 or list2（整條接上即可）。回傳 dummy.next。時間 O(m + n)、空間 O(1)。" }
    ],
    starter: "# ListNode 已由系統提供：ListNode(val, next)\ndef merge_two_lists(list1, list2):\n    # 回傳合併後的頭節點\n    pass\n",
    runner: {
      fn: "merge_two_lists",
      types: {"args":["list","list"],"ret":"list"},
      cases: [
        { args: [[1,2,4],[1,3,4]], expect: "[1,1,2,3,4,4]" },
        { args: [[],[]], expect: "[]" },
        { args: [[],[0]], expect: "[0]" },
        { args: [[5],[1,2,4]], expect: "[1,2,4,5]" },
        { args: [[1,1],[1,1]], expect: "[1,1,1,1]" },
        { args: [[2],[1]], expect: "[1,2]" }
      ]
    }
  },
  {
    id: 23,
    title: "Merge K Sorted Lists",
    slug: "merge-k-sorted-lists",
    topic: "Linked List",
    diff: "Hard",
    description: "給定一個包含 k 個鏈結串列的陣列 lists，每個串列都已經由小到大排序。請把所有串列合併成一個排序串列，並回傳合併後的頭節點。\n\n【本站格式】lists 以「陣列的陣列」表示，系統會把每個內層陣列轉成 ListNode 串列，你收到的是一個 ListNode（或 None）的 Python list。",
    examples: [
      "Input:  lists = [[1,4,5],[1,3,4],[2,6]]\nOutput: [1,1,2,3,4,4,5,6]",
      "Input:  lists = []\nOutput: []",
      "Input:  lists = [[]]\nOutput: []"
    ],
    constraints: [
      "k == lists.length",
      "0 <= k <= 10^4",
      "0 <= lists[i].length <= 500",
      "-10^4 <= lists[i][j] <= 10^4",
      "lists[i] 依升序排序",
      "所有 lists[i].length 的總和不超過 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "先想最簡單的做法：兩兩合併（Merge Two Sorted Lists）。但如果一條一條依序合併，前面的結果會被重複走很多次。有沒有辦法每次「直接挑出所有串列頭部中最小的那個」？" },
      { level: 2, type: "logic", message: "用最小堆（min-heap）：把每條串列的頭節點放進堆，每次彈出最小的節點接到結果後面，並把該節點的下一個節點推入堆。堆的大小最多是 k，所以每次操作 O(log k)。另一個思路是「分治」：把串列兩兩配對合併，重複直到剩下一條。" },
      { level: 3, type: "code-hint", message: "heapq 比較元組時，若值相同會去比較 ListNode 本身而報錯，所以請放入 (node.val, index, node)，用不重複的 index 當作平手時的比較依據。總時間 O(N log k)，N 是所有節點總數。" }
    ],
    starter: "# ListNode 已由系統提供：ListNode(val, next)\ndef merge_k_lists(lists):\n    # lists 是 ListNode 的 Python list（元素可能為 None）\n    pass\n",
    runner: {
      fn: "merge_k_lists",
      types: {"args":["listarr"],"ret":"list"},
      cases: [
        { args: [[[1,4,5],[1,3,4],[2,6]]], expect: "[1,1,2,3,4,4,5,6]" },
        { args: [[]], expect: "[]" },
        { args: [[[]]], expect: "[]" },
        { args: [[[1],[0]]], expect: "[0,1]" },
        { args: [[[],[1],[]]], expect: "[1]" },
        { args: [[[-2,-1,-1,-1],[],[3]]], expect: "[-2,-1,-1,-1,3]" }
      ]
    }
  },
  {
    id: 19,
    title: "Remove Nth Node From End of List",
    slug: "remove-nth-node-from-end-of-list",
    topic: "Linked List",
    diff: "Medium",
    description: "給定一個鏈結串列的頭節點 head，請移除串列「倒數第 n 個」節點，並回傳新的頭節點。\n\n【本站格式】鏈結串列以陣列表示（空串列為 []）。系統會在呼叫你的函式前，把陣列轉成 ListNode 串列（欄位 val、next，已內建，不需自行定義）；你回傳 ListNode 後，系統會自動轉回陣列比對。",
    examples: [
      "Input:  head = [1,2,3,4,5], n = 2\nOutput: [1,2,3,5]",
      "Input:  head = [1], n = 1\nOutput: []",
      "Input:  head = [1,2], n = 1\nOutput: [1]"
    ],
    constraints: [
      "串列的節點數量為 sz",
      "1 <= sz <= 30",
      "0 <= Node.val <= 100",
      "1 <= n <= sz",
      "進階：你能只掃描一次串列就完成嗎？"
    ],
    hints: [
      { level: 1, type: "concept", message: "「倒數第 n 個」需要知道串列總長度。如果不想先走一遍算長度，能不能用兩個指標，讓它們之間永遠保持固定的距離？" },
      { level: 2, type: "logic", message: "快慢雙指針：先讓 fast 指標往前走 n 步，之後 fast 與 slow 一起前進。當 fast 走到尾端時，slow 恰好停在「要被刪除節點的前一個」。" },
      { level: 3, type: "code-hint", message: "因為可能要刪除頭節點本身，請使用虛擬頭節點 dummy（dummy.next = head）。slow = fast = dummy；fast 先走 n + 1 步（或 n 步並檢查邊界），再同步前進直到 fast 為 None，最後 slow.next = slow.next.next。回傳 dummy.next。只需一次掃描。" }
    ],
    starter: "# ListNode 已由系統提供：ListNode(val, next)\ndef remove_nth_from_end(head, n):\n    # 回傳刪除倒數第 n 個節點後的頭節點\n    pass\n",
    runner: {
      fn: "remove_nth_from_end",
      types: {"args":["list","json"],"ret":"list"},
      cases: [
        { args: [[1,2,3,4,5],2], expect: "[1,2,3,5]" },
        { args: [[1],1], expect: "[]" },
        { args: [[1,2],1], expect: "[1]" },
        { args: [[1,2],2], expect: "[2]" },
        { args: [[1,2,3],3], expect: "[2,3]" },
        { args: [[1,2,3,4,5],5], expect: "[2,3,4,5]" },
        { args: [[1,2,3,4,5],1], expect: "[1,2,3,4]" }
      ]
    }
  },
  {
    id: 143,
    title: "Reorder List",
    slug: "reorder-list",
    topic: "Linked List",
    diff: "Medium",
    description: "給定一個單向鏈結串列 L0 → L1 → … → Ln-1 → Ln，請將它重新排列成 L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …。你不可以只是修改節點的值，必須實際更改節點之間的連結。\n\n【本站判題規則】原題函式沒有回傳值，本站請在完成後 return head（頭節點）。\n\n【本站格式】鏈結串列以陣列表示（空串列為 []）。系統會在呼叫你的函式前，把陣列轉成 ListNode 串列（欄位 val、next，已內建，不需自行定義）；你回傳 ListNode 後，系統會自動轉回陣列比對。",
    examples: [
      "Input:  head = [1,2,3,4]\nOutput: [1,4,2,3]",
      "Input:  head = [1,2,3,4,5]\nOutput: [1,5,2,4,3]"
    ],
    constraints: [
      "串列的節點數量範圍是 [1, 5 * 10^4]",
      "1 <= Node.val <= 1000"
    ],
    hints: [
      { level: 1, type: "concept", message: "目標順序是「頭、尾、頭的下一個、尾的前一個…」。單向鏈結串列不能從尾巴往回走，那要怎麼拿到「倒數第 k 個」節點？" },
      { level: 2, type: "logic", message: "三個步驟組合：①用快慢指針找到串列的中點，把串列切成前後兩半；②把後半段反轉（Reverse Linked List）；③把前半段與反轉後的後半段「交錯合併」。" },
      { level: 3, type: "code-hint", message: "找中點：slow、fast 起點都是 head，fast 每次走 2 步，結束時 slow 就是中點，令 second = slow.next 並 slow.next = None 切斷。反轉 second 後，用兩個指標 first、second 交錯：先暫存各自的 next，再做 first.next = second、second.next = tmp1 的連接。時間 O(n)、空間 O(1)。最後別忘了 return head。" }
    ],
    starter: "# ListNode 已由系統提供：ListNode(val, next)\ndef reorder_list(head):\n    # 原地重新排列，並回傳 head\n    return head\n",
    runner: {
      fn: "reorder_list",
      types: {"args":["list"],"ret":"list"},
      cases: [
        { args: [[1,2,3,4]], expect: "[1,4,2,3]" },
        { args: [[1,2,3,4,5]], expect: "[1,5,2,4,3]" },
        { args: [[1]], expect: "[1]" },
        { args: [[1,2]], expect: "[1,2]" },
        { args: [[1,2,3]], expect: "[1,3,2]" },
        { args: [[1,2,3,4,5,6]], expect: "[1,6,2,5,3,4]" }
      ]
    }
  },
  // --- Matrix (4) ---
  {
    id: 73,
    title: "Set Matrix Zeroes",
    slug: "set-matrix-zeroes",
    topic: "Matrix",
    diff: "Medium",
    description: "給定一個 m × n 的整數矩陣 matrix，如果某個元素為 0，就把它「所在的整列與整行」都設為 0。請「原地（in-place）」修改矩陣。\n\n【本站判題規則】完成後請 return 修改後的 matrix。",
    examples: [
      "Input:  matrix = [[1,1,1],[1,0,1],[1,1,1]]\nOutput: [[1,0,1],[0,0,0],[1,0,1]]",
      "Input:  matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]\nOutput: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]"
    ],
    constraints: [
      "m == matrix.length，n == matrix[0].length",
      "1 <= m, n <= 200",
      "-2^31 <= matrix[i][j] <= 2^31 - 1",
      "進階：你能只用 O(1) 額外空間嗎？"
    ],
    hints: [
      { level: 1, type: "concept", message: "如果你一邊掃描一邊直接把整列整行設為 0，會把「新產生的 0」跟「原本的 0」搞混。要怎麼記錄「哪些列、哪些行需要被清零」？" },
      { level: 2, type: "logic", message: "第一輪掃描：用兩個集合（或布林陣列）記錄哪些列、哪些行含有原本的 0。第二輪掃描：只要某格所在的列或行被標記，就設為 0。這是 O(m + n) 額外空間。" },
      { level: 3, type: "code-hint", message: "進階 O(1) 空間：用矩陣的「第一列」與「第一行」當作標記陣列（matrix[i][0] 標記第 i 列，matrix[0][j] 標記第 j 行），並用兩個額外變數記錄第一列、第一行本身是否原本就含 0。先依標記清零內部，最後再處理第一列與第一行。" }
    ],
    starter: "def set_zeroes(matrix):\n    # 原地修改，並回傳 matrix\n    return matrix\n",
    runner: {
      fn: "set_zeroes",
      cases: [
        { args: [[[1,1,1],[1,0,1],[1,1,1]]], expect: "[[1,0,1],[0,0,0],[1,0,1]]" },
        { args: [[[0,1,2,0],[3,4,5,2],[1,3,1,5]]], expect: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]" },
        { args: [[[1]]], expect: "[[1]]" },
        { args: [[[0]]], expect: "[[0]]" },
        { args: [[[1,0]]], expect: "[[0,0]]" },
        { args: [[[1,2],[3,4]]], expect: "[[1,2],[3,4]]" },
        { args: [[[1,2,3],[4,0,6],[7,8,0]]], expect: "[[1,0,0],[0,0,0],[0,0,0]]" }
      ]
    }
  },
  {
    id: 54,
    title: "Spiral Matrix",
    slug: "spiral-matrix",
    topic: "Matrix",
    diff: "Medium",
    description: "給定一個 m × n 的矩陣 matrix，請依「順時針螺旋」的順序（從左上角開始，先向右、再向下、再向左、再向上，依此類推）回傳矩陣中所有元素。",
    examples: [
      "Input:  matrix = [[1,2,3],[4,5,6],[7,8,9]]\nOutput: [1,2,3,6,9,8,7,4,5]",
      "Input:  matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]\nOutput: [1,2,3,4,8,12,11,10,9,5,6,7]"
    ],
    constraints: [
      "m == matrix.length，n == matrix[i].length",
      "1 <= m, n <= 10",
      "-100 <= matrix[i][j] <= 100"
    ],
    hints: [
      { level: 1, type: "concept", message: "螺旋走訪可以想成「一圈一圈剝洋蔥」：每次走完最外圈，剩下的就是一個更小的矩陣。你需要用什麼變數來描述『目前還沒走過的範圍』？" },
      { level: 2, type: "logic", message: "用四個邊界：top、bottom、left、right。依序走：上緣由左到右（走完 top++）、右緣由上到下（right--）、下緣由右到左（bottom--）、左緣由下到上（left++）。每走完一邊就縮小邊界。" },
      { level: 3, type: "code-hint", message: "迴圈條件 top <= bottom 且 left <= right。重點在邊界檢查：走「下緣」與「左緣」之前，必須再確認 top <= bottom（還有列）以及 left <= right（還有行），否則在只剩單列或單行時會重複走訪元素。" }
    ],
    starter: "def spiral_order(matrix):\n    # 回傳順時針螺旋順序的元素列表\n    pass\n",
    runner: {
      fn: "spiral_order",
      cases: [
        { args: [[[1,2,3],[4,5,6],[7,8,9]]], expect: "[1,2,3,6,9,8,7,4,5]" },
        { args: [[[1,2,3,4],[5,6,7,8],[9,10,11,12]]], expect: "[1,2,3,4,8,12,11,10,9,5,6,7]" },
        { args: [[[1]]], expect: "[1]" },
        { args: [[[1,2,3]]], expect: "[1,2,3]" },
        { args: [[[1],[2],[3]]], expect: "[1,2,3]" },
        { args: [[[1,2],[3,4]]], expect: "[1,2,4,3]" },
        { args: [[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]], expect: "[1,2,3,6,9,12,11,10,7,4,5,8]" }
      ]
    }
  },
  {
    id: 48,
    title: "Rotate Image",
    slug: "rotate-image",
    topic: "Matrix",
    diff: "Medium",
    description: "給定一個 n × n 的二維矩陣 matrix，代表一張圖片，請將圖片「順時針旋轉 90 度」。你必須「原地（in-place）」旋轉，不可以另外配置一個二維矩陣。\n\n【本站判題規則】完成後請 return 旋轉後的 matrix。",
    examples: [
      "Input:  matrix = [[1,2,3],[4,5,6],[7,8,9]]\nOutput: [[7,4,1],[8,5,2],[9,6,3]]",
      "Input:  matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]\nOutput: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]"
    ],
    constraints: [
      "n == matrix.length == matrix[i].length",
      "1 <= n <= 20",
      "-1000 <= matrix[i][j] <= 1000"
    ],
    hints: [
      { level: 1, type: "concept", message: "先在紙上觀察 3×3 的例子：第一列 [1,2,3] 旋轉後變成最後一行 [1,2,3]（由上到下）。有沒有什麼「簡單的變換組合」可以做出 90 度旋轉？" },
      { level: 2, type: "logic", message: "順時針旋轉 90 度 = 先「轉置」（沿主對角線翻轉，matrix[i][j] 與 matrix[j][i] 互換），再「把每一列左右反轉」。兩個步驟都可以原地完成。" },
      { level: 3, type: "code-hint", message: "轉置：for i in range(n): for j in range(i+1, n): 互換 matrix[i][j] 與 matrix[j][i]。反轉：對每一列呼叫 row.reverse()。時間 O(n²)、額外空間 O(1)。也可以用「一圈一圈、四個格子一組循環交換」的做法。" }
    ],
    starter: "def rotate(matrix):\n    # 原地順時針旋轉 90 度，並回傳 matrix\n    return matrix\n",
    runner: {
      fn: "rotate",
      cases: [
        { args: [[[1,2,3],[4,5,6],[7,8,9]]], expect: "[[7,4,1],[8,5,2],[9,6,3]]" },
        { args: [[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]], expect: "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]" },
        { args: [[[1]]], expect: "[[1]]" },
        { args: [[[1,2],[3,4]]], expect: "[[3,1],[4,2]]" },
        { args: [[[1,2,3,4,5],[6,7,8,9,10],[11,12,13,14,15],[16,17,18,19,20],[21,22,23,24,25]]], expect: "[[21,16,11,6,1],[22,17,12,7,2],[23,18,13,8,3],[24,19,14,9,4],[25,20,15,10,5]]" }
      ]
    }
  },
  {
    id: 79,
    title: "Word Search",
    slug: "word-search",
    topic: "Matrix",
    diff: "Medium",
    description: "給定一個 m × n 的字元網格 board 和一個字串 word，如果 word 存在於網格中，回傳 true，否則回傳 false。單字必須由「依序相鄰」的格子（水平或垂直相鄰）中的字母組成，且同一個格子在一條路徑中不能被重複使用。",
    examples: [
      "Input:  board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"\nOutput: true",
      "Input:  board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"SEE\"\nOutput: true",
      "Input:  board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCB\"\nOutput: false\nExplanation: 最後的 'B' 只能重複使用第一個格子，不被允許。"
    ],
    constraints: [
      "m == board.length，n == board[i].length",
      "1 <= m, n <= 6",
      "1 <= word.length <= 15",
      "board 與 word 只包含大小寫英文字母"
    ],
    hints: [
      { level: 1, type: "concept", message: "這是在網格上「試探路徑」的問題：走到一個格子後，下一步有最多四個方向可以選。走不通時要退回上一步換個方向——這是回溯（backtracking）／DFS 的典型場景。" },
      { level: 2, type: "logic", message: "對網格中每一個格子都當作起點試試看。DFS(i, j, k) 表示「從 (i, j) 出發，能否匹配 word[k:]」。要檢查邊界、字元是否相同、以及該格子是否已在目前路徑中使用過。" },
      { level: 3, type: "code-hint", message: "進入格子後先把它標記為已使用（例如暫時改成 '#'，或用 visited 集合），遞迴往四個方向找 word[k+1:]；無論成功與否，離開前都要還原標記（回溯）。當 k == len(word) 時代表整個單字匹配完成，回傳 True。" }
    ],
    starter: "def exist(board, word):\n    # 回傳 word 是否存在於 board 中\n    pass\n",
    runner: {
      fn: "exist",
      cases: [
        { args: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],"ABCCED"], expect: "true" },
        { args: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],"SEE"], expect: "true" },
        { args: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],"ABCB"], expect: "false" },
        { args: [[["a"]],"a"], expect: "true" },
        { args: [[["a","b"]],"ba"], expect: "true" },
        { args: [[["a","a"]],"aaa"], expect: "false" },
        { args: [[["C","A","A"],["A","A","A"],["B","C","D"]],"AAB"], expect: "true" }
      ]
    }
  },
  // --- String (10) ---
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating-characters",
    topic: "String",
    diff: "Medium",
    description: "給定一個字串 s，請找出其中「不含重複字元」的最長子字串（必須連續），並回傳它的長度。",
    examples: [
      "Input:  s = \"abcabcbb\"\nOutput: 3\nExplanation: 最長的不重複子字串是 \"abc\"，長度為 3。",
      "Input:  s = \"bbbbb\"\nOutput: 1",
      "Input:  s = \"pwwkew\"\nOutput: 3\nExplanation: 答案是 \"wke\"，長度 3。注意 \"pwke\" 是子序列而不是子字串。"
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s 由英文字母、數字、符號與空白組成"
    ],
    hints: [
      { level: 1, type: "concept", message: "暴力法要檢查所有子字串。換個想法：維護一個「目前沒有重複字元的視窗」，視窗右邊界往右擴張，遇到重複時，左邊界該怎麼處理？" },
      { level: 2, type: "logic", message: "使用滑動視窗（sliding window）加上 Set 或 Hash Map。右指針每次加入一個新字元；如果這個字元已經在視窗內，就不斷移動左指針（並從集合中移除字元）直到重複消失。每一步都更新最大長度。" },
      { level: 3, type: "code-hint", message: "Hash Map 版可以更快：記錄每個字元「最後一次出現的索引」。遇到重複字元 c 且其上次索引 >= left 時，直接把 left 跳到 last[c] + 1。注意 left 只能往右不能回頭（例如 \"abba\"）。時間 O(n)。" }
    ],
    starter: "def length_of_longest_substring(s):\n    # 回傳不含重複字元的最長子字串長度\n    pass\n",
    runner: {
      fn: "length_of_longest_substring",
      cases: [
        { args: ["abcabcbb"], expect: "3" },
        { args: ["bbbbb"], expect: "1" },
        { args: ["pwwkew"], expect: "3" },
        { args: [""], expect: "0" },
        { args: [" "], expect: "1" },
        { args: ["dvdf"], expect: "3" },
        { args: ["abba"], expect: "2" }
      ]
    }
  },
  {
    id: 424,
    title: "Longest Repeating Character Replacement",
    slug: "longest-repeating-character-replacement",
    topic: "String",
    diff: "Medium",
    description: "給定一個只包含大寫英文字母的字串 s 和一個整數 k。你最多可以進行 k 次操作，每次操作可以把字串中任意一個字元替換成任意其他大寫字母。請回傳執行這些操作後，能得到的「只包含同一種字元」的最長子字串長度。",
    examples: [
      "Input:  s = \"ABAB\", k = 2\nOutput: 4\nExplanation: 把兩個 'A' 換成 'B'（或把兩個 'B' 換成 'A'），得到 \"BBBB\"。",
      "Input:  s = \"AABABBA\", k = 1\nOutput: 4\nExplanation: 把中間的 'A' 換成 'B'，得到 \"AABBBBA\"，其中 \"BBBB\" 長度為 4。"
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "s 只包含大寫英文字母",
      "0 <= k <= s.length"
    ],
    hints: [
      { level: 1, type: "concept", message: "考慮一個子字串：要把它全部變成同一種字元，最少需要替換幾次？你會想把哪一種字元保留下來？" },
      { level: 2, type: "logic", message: "答案是「子字串長度 − 出現次數最多的字元的次數」。只要這個數值 <= k，該子字串就是合法的。因此可以用滑動視窗：維護視窗內每個字元的計數，視窗不合法時就收縮左邊界。" },
      { level: 3, type: "code-hint", message: "右指針每次擴張並更新 count 與 maxFreq（視窗內曾出現過的最大頻率）。當 (視窗長度 − maxFreq) > k 時，左指針右移一格並減少對應計數。答案是過程中視窗長度的最大值。一個常見技巧：maxFreq 不需要在收縮時下降，因為只有它變大才可能讓答案變大。時間 O(n)。" }
    ],
    starter: "def character_replacement(s, k):\n    # 回傳最多替換 k 次後，相同字元子字串的最大長度\n    pass\n",
    runner: {
      fn: "character_replacement",
      cases: [
        { args: ["ABAB",2], expect: "4" },
        { args: ["AABABBA",1], expect: "4" },
        { args: ["AAAA",0], expect: "4" },
        { args: ["ABCDE",1], expect: "2" },
        { args: ["A",0], expect: "1" },
        { args: ["ABBB",2], expect: "4" },
        { args: ["AAAAABBBBB",3], expect: "8" }
      ]
    }
  },
  {
    id: 76,
    title: "Minimum Window Substring",
    slug: "minimum-window-substring",
    topic: "String",
    diff: "Hard",
    description: "給定兩個字串 s 和 t，請回傳 s 中「涵蓋 t 所有字元（包含重複次數）」的最短子字串。如果 s 中不存在這樣的子字串，回傳空字串 \"\"。測資保證答案是唯一的。",
    examples: [
      "Input:  s = \"ADOBECODEBANC\", t = \"ABC\"\nOutput: \"BANC\"\nExplanation: 最短且包含 'A'、'B'、'C' 的子字串是 \"BANC\"。",
      "Input:  s = \"a\", t = \"a\"\nOutput: \"a\"",
      "Input:  s = \"a\", t = \"aa\"\nOutput: \"\"\nExplanation: t 需要兩個 'a'，但 s 只有一個，所以無解。"
    ],
    constraints: [
      "m == s.length，n == t.length",
      "1 <= m, n <= 10^5",
      "s 與 t 由大小寫英文字母組成",
      "進階：能否設計出 O(m + n) 的演算法？"
    ],
    hints: [
      { level: 1, type: "concept", message: "這是滑動視窗的經典題。思考：右邊界不斷擴張直到視窗「涵蓋」t 為止；一旦涵蓋了，就嘗試收縮左邊界看看能不能更短。" },
      { level: 2, type: "logic", message: "用一個 Hash Map 記錄 t 中每個字元「還需要幾個」，並用一個計數器 missing 記錄還缺幾個字元（含重複）。右指針加入字元時更新計數；當 missing 變成 0，視窗合法，就開始右移左指針盡量縮小，同時記錄最短的視窗。" },
      { level: 3, type: "code-hint", message: "擴張：若 s[r] 在需求中且仍缺，missing -= 1，然後 need[s[r]] -= 1。當 missing == 0：不斷收縮 left，只要 need[s[left]] < 0（代表該字元多餘）就可以丟掉。此時比較並更新最短答案；接著再丟掉一個必要字元（need += 1、missing += 1）以繼續尋找下一個視窗。時間 O(m + n)。" }
    ],
    starter: "def min_window(s, t):\n    # 回傳涵蓋 t 所有字元的最短子字串；沒有則回傳 \"\"\n    pass\n",
    runner: {
      fn: "min_window",
      cases: [
        { args: ["ADOBECODEBANC","ABC"], expect: "\"BANC\"" },
        { args: ["a","a"], expect: "\"a\"" },
        { args: ["a","aa"], expect: "\"\"" },
        { args: ["ab","b"], expect: "\"b\"" },
        { args: ["aa","aa"], expect: "\"aa\"" },
        { args: ["cabwefgewcwaefgcf","cae"], expect: "\"cwae\"" },
        { args: ["bba","ab"], expect: "\"ba\"" }
      ]
    }
  },
  {
    id: 242,
    title: "Valid Anagram",
    slug: "valid-anagram",
    topic: "String",
    diff: "Easy",
    description: "給定兩個字串 s 和 t，如果 t 是 s 的字母異位詞（Anagram，也就是使用完全相同的字元、且每個字元的出現次數也相同，只是排列順序不同），回傳 true，否則回傳 false。",
    examples: [
      "Input:  s = \"anagram\", t = \"nagaram\"\nOutput: true",
      "Input:  s = \"rat\", t = \"car\"\nOutput: false"
    ],
    constraints: [
      "1 <= s.length, t.length <= 5 * 10^4",
      "s 與 t 只包含小寫英文字母",
      "進階：如果輸入包含 Unicode 字元，你要如何調整解法？"
    ],
    hints: [
      { level: 1, type: "concept", message: "兩個字串互為異位詞的條件是什麼？如果長度不同，答案立刻就知道了。長度相同時，要比較的是什麼？" },
      { level: 2, type: "logic", message: "比較「每個字元出現的次數」是否完全一致。可以用 Hash Map（或固定 26 格的陣列）統計 s 的字元次數，再逐一扣掉 t 的字元次數，最後全部歸零就是異位詞。" },
      { level: 3, type: "code-hint", message: "最簡單：sorted(s) == sorted(t)，O(n log n)。計數版本：先檢查長度；用 Counter 或長度 26 的陣列，s 的字元 +1、t 的字元 −1，最後檢查是否全為 0。時間 O(n)，空間 O(1)（只有 26 個字母）。" }
    ],
    starter: "def is_anagram(s, t):\n    # 回傳 t 是否為 s 的字母異位詞\n    pass\n",
    runner: {
      fn: "is_anagram",
      cases: [
        { args: ["anagram","nagaram"], expect: "true" },
        { args: ["rat","car"], expect: "false" },
        { args: ["a","a"], expect: "true" },
        { args: ["ab","a"], expect: "false" },
        { args: ["aacc","ccac"], expect: "false" },
        { args: ["listen","silent"], expect: "true" }
      ]
    }
  },
  {
    id: 49,
    title: "Group Anagrams",
    slug: "group-anagrams",
    topic: "String",
    diff: "Medium",
    description: "給定一個字串陣列 strs，請將「互為字母異位詞」的字串分在同一組。可以依任意順序回傳答案。\n\n【本站判題規則】為了能用字串比對結果，請讓每一組內的字串由小到大排序，且各組之間依字典序由小到大排序後回傳。",
    examples: [
      "Input:  strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\nOutput: [[\"ate\",\"eat\",\"tea\"],[\"bat\"],[\"nat\",\"tan\"]]",
      "Input:  strs = [\"\"]\nOutput: [[\"\"]]",
      "Input:  strs = [\"a\"]\nOutput: [[\"a\"]]"
    ],
    constraints: [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] 只包含小寫英文字母"
    ],
    hints: [
      { level: 1, type: "concept", message: "互為異位詞的字串有什麼共同點？如果能為每個字串算出一個「代表它這個異位詞家族的標記」，是不是就能把相同標記的字串放進同一個桶子？" },
      { level: 2, type: "logic", message: "兩個字串是異位詞，當且僅當它們排序後的結果相同。所以可以用「排序後的字串」當成 Hash Map 的 key，value 是原字串的列表。" },
      { level: 3, type: "code-hint", message: "對每個字串 w：key = ''.join(sorted(w))，把 w 加到 groups[key]。最後回傳所有 groups 的值。時間 O(N × K log K)，K 為字串最長長度。若想更快，可以用「26 個字母的出現次數」組成 tuple 當 key，這樣可以降到 O(N × K)。最後記得依本站規則排序輸出。" }
    ],
    starter: "def group_anagrams(strs):\n    # 回傳分組結果；每組內由小到大排序，整體依字典序排序\n    pass\n",
    runner: {
      fn: "group_anagrams",
      cases: [
        { args: [["eat","tea","tan","ate","nat","bat"]], expect: "[[\"ate\",\"eat\",\"tea\"],[\"bat\"],[\"nat\",\"tan\"]]" },
        { args: [[""]], expect: "[[\"\"]]" },
        { args: [["a"]], expect: "[[\"a\"]]" },
        { args: [["abc","bca","cab","xyz"]], expect: "[[\"abc\",\"bca\",\"cab\"],[\"xyz\"]]" },
        { args: [["ab","ba","ab"]], expect: "[[\"ab\",\"ab\",\"ba\"]]" },
        { args: [["",""]], expect: "[[\"\",\"\"]]" }
      ]
    }
  },
  {
    id: 20,
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    topic: "String",
    diff: "Easy",
    description: "給定一個只包含字元 '('、')'、'{'、'}'、'['、']' 的字串 s，判斷它是否為有效的括號字串。有效的條件：①左括號必須用相同類型的右括號閉合 ②左括號必須以正確的順序閉合 ③每個右括號都有一個對應的相同類型左括號。",
    examples: [
      "Input:  s = \"()\"\nOutput: true",
      "Input:  s = \"()[]{}\"\nOutput: true",
      "Input:  s = \"(]\"\nOutput: false",
      "Input:  s = \"([)]\"\nOutput: false\nExplanation: 括號類型都有配對，但閉合順序錯誤。"
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "s 只由 '()[]{}' 組成"
    ],
    hints: [
      { level: 1, type: "concept", message: "括號的閉合規則是「最後打開的，要最先關閉」。哪一種資料結構天生就是後進先出（LIFO）？" },
      { level: 2, type: "logic", message: "使用堆疊（stack）。遇到左括號就推入堆疊；遇到右括號時，檢查堆疊頂端是否是對應的左括號，是的話就彈出，不是（或堆疊為空）就直接判定無效。" },
      { level: 3, type: "code-hint", message: "建立一個對應表 {')': '(', ']': '[', '}': '{'}。走訪完整個字串後，堆疊必須是空的才算有效（否則還有沒關閉的左括號，例如 \"((\"）。時間 O(n)、空間 O(n)。" }
    ],
    starter: "def is_valid(s):\n    # 回傳括號字串是否有效\n    pass\n",
    runner: {
      fn: "is_valid",
      cases: [
        { args: ["()"], expect: "true" },
        { args: ["()[]{}"], expect: "true" },
        { args: ["(]"], expect: "false" },
        { args: ["([)]"], expect: "false" },
        { args: ["{[]}"], expect: "true" },
        { args: ["]"], expect: "false" },
        { args: ["(("], expect: "false" }
      ]
    }
  },
  {
    id: 125,
    title: "Valid Palindrome",
    slug: "valid-palindrome",
    topic: "String",
    diff: "Easy",
    description: "如果一個字串在「將所有大寫字母轉為小寫、並移除所有非英數字元」之後，正著讀與反著讀都相同，那麼它就是回文。給定字串 s，如果它是回文，回傳 true，否則回傳 false。",
    examples: [
      "Input:  s = \"A man, a plan, a canal: Panama\"\nOutput: true\nExplanation: 處理後是 \"amanaplanacanalpanama\"，是回文。",
      "Input:  s = \"race a car\"\nOutput: false\nExplanation: 處理後是 \"raceacar\"，不是回文。",
      "Input:  s = \" \"\nOutput: true\nExplanation: 移除非英數字元後是空字串，空字串視為回文。"
    ],
    constraints: [
      "1 <= s.length <= 2 * 10^5",
      "s 只包含可列印的 ASCII 字元"
    ],
    hints: [
      { level: 1, type: "concept", message: "先想怎麼「忽略」不相關的字元。你可以先清理字串，也可以在比較的過程中直接跳過它們。" },
      { level: 2, type: "logic", message: "雙指針：left 從頭、right 從尾往中間移動。遇到非英數字元就跳過；兩邊都停在英數字元時，比較它們（忽略大小寫）是否相同，不同就直接回傳 false。" },
      { level: 3, type: "code-hint", message: "兩個指針相遇或交錯後都沒有不同，就回傳 true。Python 可使用 str.isalnum() 判斷是否為英文字母或數字，用 lower() 統一大小寫。時間 O(n)、空間 O(1)（雙指針版本）。" }
    ],
    starter: "def is_palindrome(s):\n    # 忽略大小寫與非英數字元，判斷是否為回文\n    pass\n",
    runner: {
      fn: "is_palindrome",
      cases: [
        { args: ["A man, a plan, a canal: Panama"], expect: "true" },
        { args: ["race a car"], expect: "false" },
        { args: [" "], expect: "true" },
        { args: ["0P"], expect: "false" },
        { args: ["ab_a"], expect: "true" },
        { args: ["Was it a car or a cat I saw?"], expect: "true" }
      ]
    }
  },
  {
    id: 5,
    title: "Longest Palindromic Substring",
    slug: "longest-palindromic-substring",
    topic: "String",
    diff: "Medium",
    description: "給定一個字串 s，請找出其中「最長的回文子字串」並回傳。\n\n【本站判題規則】若有多個長度相同的最長回文子字串，請回傳「起始位置最靠左」的那一個（例如 \"babad\" 回傳 \"bab\"）。",
    examples: [
      "Input:  s = \"babad\"\nOutput: \"bab\"\nExplanation: \"aba\" 也是合法答案，但依本站規則取起始位置較左的 \"bab\"。",
      "Input:  s = \"cbbd\"\nOutput: \"bb\""
    ],
    constraints: [
      "1 <= s.length <= 1000",
      "s 只包含數字與英文字母"
    ],
    hints: [
      { level: 1, type: "concept", message: "回文有一個很好用的性質：它是以「中心」對稱的。換個角度：如果我固定一個中心，能向兩側擴張多遠？" },
      { level: 2, type: "logic", message: "枚舉每個可能的中心，並向左右擴張到不再相等為止。注意中心有兩種：奇數長度（中心是單一字元）與偶數長度（中心是相鄰兩個字元之間）。記錄擴張後最長的那個。" },
      { level: 3, type: "code-hint", message: "對每個 i，分別呼叫 expand(i, i) 與 expand(i, i+1)。expand(l, r)：當 l >= 0、r < n 且 s[l] == s[r] 時，l -= 1、r += 1；結束時回文範圍是 s[l+1 : r]。只有長度「嚴格大於」目前最佳時才更新，這樣平手時會保留起點較左的答案。時間 O(n²)。進階可研究 Manacher 演算法（O(n)）。" }
    ],
    starter: "def longest_palindrome(s):\n    # 回傳最長回文子字串（平手取起點最靠左者）\n    pass\n",
    runner: {
      fn: "longest_palindrome",
      cases: [
        { args: ["babad"], expect: "\"bab\"" },
        { args: ["cbbd"], expect: "\"bb\"" },
        { args: ["a"], expect: "\"a\"" },
        { args: ["ac"], expect: "\"a\"" },
        { args: ["forgeeksskeegfor"], expect: "\"geeksskeeg\"" },
        { args: ["abacdfgdcaba"], expect: "\"aba\"" },
        { args: ["aaaa"], expect: "\"aaaa\"" }
      ]
    }
  },
  {
    id: 647,
    title: "Palindromic Substrings",
    slug: "palindromic-substrings",
    topic: "String",
    diff: "Medium",
    description: "給定一個字串 s，請回傳其中「回文子字串」的數量。位置不同的子字串即使內容相同，也要分開計算。",
    examples: [
      "Input:  s = \"abc\"\nOutput: 3\nExplanation: 三個回文子字串：\"a\"、\"b\"、\"c\"。",
      "Input:  s = \"aaa\"\nOutput: 6\nExplanation: 六個回文子字串：\"a\"、\"a\"、\"a\"、\"aa\"、\"aa\"、\"aaa\"。"
    ],
    constraints: [
      "1 <= s.length <= 1000",
      "s 由小寫英文字母組成"
    ],
    hints: [
      { level: 1, type: "concept", message: "這題與 Longest Palindromic Substring 非常像，只是從「找最長」變成「全部數一遍」。" },
      { level: 2, type: "logic", message: "同樣枚舉每個中心（奇數與偶數兩種）。從中心向外擴張，每成功擴張一次（s[l] == s[r]），就代表又找到一個新的回文子字串，計數加 1。" },
      { level: 3, type: "code-hint", message: "對每個 i 做 count(i, i) 與 count(i, i+1)。count(l, r) 內：while l >= 0 and r < n and s[l] == s[r]: total += 1; l -= 1; r += 1。時間 O(n²)、空間 O(1)。" }
    ],
    starter: "def count_substrings(s):\n    # 回傳回文子字串的總數\n    pass\n",
    runner: {
      fn: "count_substrings",
      cases: [
        { args: ["abc"], expect: "3" },
        { args: ["aaa"], expect: "6" },
        { args: ["a"], expect: "1" },
        { args: ["abba"], expect: "6" },
        { args: ["racecar"], expect: "10" },
        { args: ["aaaaa"], expect: "15" }
      ]
    }
  },
  {
    id: 271,
    title: "Encode and Decode Strings",
    slug: "encode-and-decode-strings",
    topic: "String",
    diff: "Medium",
    description: "請設計一個演算法，把「字串列表」編碼成「單一字串」，這個編碼後的字串會被傳送到另一端，再被解碼還原成原本的字串列表。請實作 encode(strs) → str 與 decode(s) → list[str]。\n\n注意：字串中可能包含任何字元（包含數字、'#'、逗號、冒號等），所以不能用某個特殊字元當分隔符而假設它不會出現在字串裡；也不可以使用任何序列化的內建函式（如 eval、json）。\n\n【本站判題規則】系統會對每筆測資執行 decode(encode(strs))，檢查結果是否與原列表完全相同。",
    examples: [
      "Input:  strs = [\"lint\",\"code\",\"love\",\"you\"]\nOutput: [\"lint\",\"code\",\"love\",\"you\"]\nExplanation: decode(encode(strs)) 必須還原出原列表。",
      "Input:  strs = [\"we\",\"say\",\":\",\"yes\"]\nOutput: [\"we\",\"say\",\":\",\"yes\"]"
    ],
    constraints: [
      "0 <= strs.length < 100",
      "0 <= strs[i].length < 200",
      "strs[i] 可以包含任何 ASCII 字元"
    ],
    hints: [
      { level: 1, type: "concept", message: "如果用某個符號（例如逗號）把字串接起來，萬一字串本身就含有這個符號，解碼時就會切錯。你需要的是一種「不管內容是什麼，都能無歧義地切開」的方法。" },
      { level: 2, type: "logic", message: "經典做法是「長度前綴」：對每個字串，先寫下它的長度，再接一個固定的分隔符（例如 '#'），然後接字串本身。解碼時先讀長度、再「照長度」取出內容，內容裡長得再像分隔符也不會影響。" },
      { level: 3, type: "code-hint", message: "encode：''.join(str(len(s)) + '#' + s for s in strs)。decode：用索引 i 掃描；從 i 開始找到下一個 '#'，位置為 j；length = int(s[i:j])；字串內容 = s[j+1 : j+1+length]；然後 i = j + 1 + length。注意：找 '#' 要從目前的 i 開始（長度數字之後的第一個 '#'），不要被內容中的 '#' 干擾。" }
    ],
    starter: "def encode(strs):\n    # 把字串列表編碼成單一字串\n    pass\n\ndef decode(s):\n    # 把編碼字串還原成字串列表\n    pass\n",
    runner: {
      fn: "encode",
      expr: "decode(encode(a0))",
      cases: [
        { args: [["lint","code","love","you"]], expect: "[\"lint\",\"code\",\"love\",\"you\"]" },
        { args: [["we","say",":","yes"]], expect: "[\"we\",\"say\",\":\",\"yes\"]" },
        { args: [[""]], expect: "[\"\"]" },
        { args: [[]], expect: "[]" },
        { args: [["#","4#abc","",":;"]], expect: "[\"#\",\"4#abc\",\"\",\":;\"]" },
        { args: [["a","","b"]], expect: "[\"a\",\"\",\"b\"]" },
        { args: [["10#aaaaaaaaaa","3#","#3"]], expect: "[\"10#aaaaaaaaaa\",\"3#\",\"#3\"]" }
      ]
    }
  },
  // --- Tree (11) ---
  {
    id: 104,
    title: "Maximum Depth of Binary Tree",
    slug: "maximum-depth-of-binary-tree",
    topic: "Tree",
    diff: "Easy",
    description: "給定一棵二元樹的根節點 root，請回傳它的「最大深度」。最大深度是指從根節點到最遠葉節點的最長路徑上的節點數量。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [3,9,20,null,null,15,7]\nOutput: 3",
      "Input:  root = [1,null,2]\nOutput: 2"
    ],
    constraints: [
      "樹的節點數量範圍是 [0, 10^4]",
      "-100 <= Node.val <= 100"
    ],
    hints: [
      { level: 1, type: "concept", message: "一棵樹的深度可以用它的子樹來定義。如果你已經知道左子樹和右子樹各自的最大深度，整棵樹的最大深度是多少？" },
      { level: 2, type: "logic", message: "遞迴：空節點的深度是 0；否則深度 = 1 + max(左子樹深度, 右子樹深度)。這是樹的 DFS（深度優先搜尋）最基本的形式。" },
      { level: 3, type: "code-hint", message: "def max_depth(root)：if root is None: return 0；return 1 + max(max_depth(root.left), max_depth(root.right))。也可以用 BFS 逐層走訪，統計總共有幾層。時間 O(n)、空間 O(h)（h 為樹高，遞迴堆疊）。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef max_depth(root):\n    # 回傳二元樹的最大深度\n    pass\n",
    runner: {
      fn: "max_depth",
      types: {"args":["tree"]},
      cases: [
        { args: [[3,9,20,null,null,15,7]], expect: "3" },
        { args: [[1,null,2]], expect: "2" },
        { args: [[]], expect: "0" },
        { args: [[1]], expect: "1" },
        { args: [[1,2,3,4,null,null,5]], expect: "3" }
      ]
    }
  },
  {
    id: 100,
    title: "Same Tree",
    slug: "same-tree",
    topic: "Tree",
    diff: "Easy",
    description: "給定兩棵二元樹的根節點 p 和 q，請判斷這兩棵樹是否「相同」。相同的定義是：結構完全一樣，且對應節點的值也都相同。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  p = [1,2,3], q = [1,2,3]\nOutput: true",
      "Input:  p = [1,2], q = [1,null,2]\nOutput: false\nExplanation: 結構不同：2 在 p 是左孩子，在 q 是右孩子。",
      "Input:  p = [1,2,1], q = [1,1,2]\nOutput: false"
    ],
    constraints: [
      "兩棵樹的節點數量範圍都是 [0, 100]",
      "-10^4 <= Node.val <= 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "兩棵樹相同，意味著「根相同」、「左子樹相同」、「右子樹相同」三件事都成立。這是不是又讓你想到遞迴？" },
      { level: 2, type: "logic", message: "同時走訪兩棵樹。遞迴基底：兩個節點都是空 → 相同；只有一個是空 → 不同；兩個都不空但值不同 → 不同。否則繼續比較左右子樹，兩邊都相同才算相同。" },
      { level: 3, type: "code-hint", message: "if not p and not q: return True；if not p or not q: return False；if p.val != q.val: return False；return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)。時間 O(n)。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef is_same_tree(p, q):\n    # 回傳兩棵樹是否相同\n    pass\n",
    runner: {
      fn: "is_same_tree",
      types: {"args":["tree","tree"]},
      cases: [
        { args: [[1,2,3],[1,2,3]], expect: "true" },
        { args: [[1,2],[1,null,2]], expect: "false" },
        { args: [[1,2,1],[1,1,2]], expect: "false" },
        { args: [[],[]], expect: "true" },
        { args: [[1],[]], expect: "false" },
        { args: [[1,2,3,4],[1,2,3,4]], expect: "true" }
      ]
    }
  },
  {
    id: 226,
    title: "Invert Binary Tree",
    slug: "invert-binary-tree",
    topic: "Tree",
    diff: "Easy",
    description: "給定一棵二元樹的根節點 root，請將這棵樹「左右翻轉」（每個節點的左右子樹互換），並回傳翻轉後的根節點。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [4,2,7,1,3,6,9]\nOutput: [4,7,2,9,6,3,1]",
      "Input:  root = [2,1,3]\nOutput: [2,3,1]",
      "Input:  root = []\nOutput: []"
    ],
    constraints: [
      "樹的節點數量範圍是 [0, 100]",
      "-100 <= Node.val <= 100"
    ],
    hints: [
      { level: 1, type: "concept", message: "翻轉整棵樹，其實就是「對每一個節點，把它的左右孩子互換」。這個動作需要對每個節點都做一次。" },
      { level: 2, type: "logic", message: "遞迴：先處理當前節點（或先遞迴處理子樹，順序都可以）——把 left 與 right 互換，然後對兩個子樹遞迴翻轉。空節點直接回傳 None。" },
      { level: 3, type: "code-hint", message: "if root is None: return None；root.left, root.right = invert_tree(root.right), invert_tree(root.left)；return root。也可以用 BFS 佇列逐層處理。時間 O(n)、空間 O(h)。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef invert_tree(root):\n    # 回傳翻轉後的根節點\n    pass\n",
    runner: {
      fn: "invert_tree",
      types: {"args":["tree"],"ret":"tree"},
      cases: [
        { args: [[4,2,7,1,3,6,9]], expect: "[4,7,2,9,6,3,1]" },
        { args: [[2,1,3]], expect: "[2,3,1]" },
        { args: [[]], expect: "[]" },
        { args: [[1,2]], expect: "[1,null,2]" },
        { args: [[1,null,2]], expect: "[1,2]" },
        { args: [[1,2,3,4,5,null,6]], expect: "[1,3,2,6,null,5,4]" }
      ]
    }
  },
  {
    id: 124,
    title: "Binary Tree Maximum Path Sum",
    slug: "binary-tree-maximum-path-sum",
    topic: "Tree",
    diff: "Hard",
    description: "二元樹中的「路徑」是一串相鄰節點的序列，序列中每對相鄰節點之間都有一條邊；同一個節點在路徑中最多出現一次，路徑不一定要經過根節點，且至少包含一個節點。路徑的「路徑和」是路徑上所有節點值的總和。給定二元樹的根節點 root，請回傳任何非空路徑的「最大路徑和」。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [1,2,3]\nOutput: 6\nExplanation: 最佳路徑是 2 → 1 → 3，和為 6。",
      "Input:  root = [-10,9,20,null,null,15,7]\nOutput: 42\nExplanation: 最佳路徑是 15 → 20 → 7，和為 42。"
    ],
    constraints: [
      "樹的節點數量範圍是 [1, 3 * 10^4]",
      "-1000 <= Node.val <= 1000"
    ],
    hints: [
      { level: 1, type: "concept", message: "考慮「以某個節點為『最高點（轉折點）』的路徑」：它可以向左子樹延伸一段、也可以向右子樹延伸一段。這樣的路徑和是多少？" },
      { level: 2, type: "logic", message: "對每個節點，定義 gain(node) = 從該節點「往下走單邊」能得到的最大路徑和。經過該節點的最佳完整路徑 = node.val + max(0, gain(左)) + max(0, gain(右))；負的貢獻直接捨棄（用 0 代替）。" },
      { level: 3, type: "code-hint", message: "後序遞迴：left = max(0, gain(node.left))、right = max(0, gain(node.right))。用一個全域（或 nonlocal）變數 best 記錄 node.val + left + right 的最大值；函式回傳給父節點的是 node.val + max(left, right)（因為父節點只能接一邊）。答案是 best。時間 O(n)。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef max_path_sum(root):\n    # 回傳最大路徑和\n    pass\n",
    runner: {
      fn: "max_path_sum",
      types: {"args":["tree"]},
      cases: [
        { args: [[1,2,3]], expect: "6" },
        { args: [[-10,9,20,null,null,15,7]], expect: "42" },
        { args: [[-3]], expect: "-3" },
        { args: [[2,-1]], expect: "2" },
        { args: [[5,4,8,11,null,13,4,7,2,null,null,null,1]], expect: "48" },
        { args: [[-2,-1]], expect: "-1" }
      ]
    }
  },
  {
    id: 102,
    title: "Binary Tree Level Order Traversal",
    slug: "binary-tree-level-order-traversal",
    topic: "Tree",
    diff: "Medium",
    description: "給定一棵二元樹的根節點 root，請回傳其節點值的「層序走訪」結果（由上到下、每一層由左到右），以「每層一個陣列」的方式表示。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [3,9,20,null,null,15,7]\nOutput: [[3],[9,20],[15,7]]",
      "Input:  root = [1]\nOutput: [[1]]",
      "Input:  root = []\nOutput: []"
    ],
    constraints: [
      "樹的節點數量範圍是 [0, 2000]",
      "-1000 <= Node.val <= 1000"
    ],
    hints: [
      { level: 1, type: "concept", message: "「一層一層」往下走，是廣度優先搜尋（BFS）的特徵。BFS 通常需要用什麼資料結構來保存「接下來要處理的節點」？" },
      { level: 2, type: "logic", message: "使用佇列（queue）。先把根節點放進去；每一輪先記下「目前佇列的大小」（也就是這一層的節點數），處理剛好這麼多個節點，並把它們的左右孩子加入佇列。每一輪處理的節點就構成一層。" },
      { level: 3, type: "code-hint", message: "from collections import deque。while q：size = len(q)；level = []；for _ in range(size)：node = q.popleft()；level.append(node.val)；若有孩子就 append 進 q；最後把 level 加入結果。別忘了先判斷 root 為空的情況。時間 O(n)。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef level_order(root):\n    # 回傳每一層節點值組成的二維陣列\n    pass\n",
    runner: {
      fn: "level_order",
      types: {"args":["tree"]},
      cases: [
        { args: [[3,9,20,null,null,15,7]], expect: "[[3],[9,20],[15,7]]" },
        { args: [[1]], expect: "[[1]]" },
        { args: [[]], expect: "[]" },
        { args: [[1,2,3,4,5]], expect: "[[1],[2,3],[4,5]]" },
        { args: [[1,null,2,null,3]], expect: "[[1],[2],[3]]" }
      ]
    }
  },
  {
    id: 297,
    title: "Serialize and Deserialize Binary Tree",
    slug: "serialize-and-deserialize-binary-tree",
    topic: "Tree",
    diff: "Hard",
    description: "序列化是把資料結構轉換成可以儲存或傳輸的字串，反序列化則是把字串還原成原本的資料結構。請設計一個演算法，可以把二元樹序列化成字串，再從字串反序列化還原成「相同的」二元樹。你可以自由決定字串格式，只要兩個函式互相配合即可。\n\n【本站判題規則】請實作 serialize(root) → str 與 deserialize(data) → TreeNode。系統會對每筆測資執行 deserialize(serialize(root))，並檢查還原後的樹是否與原樹相同。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；serialize 會收到 TreeNode 根節點；deserialize 請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [1,2,3,null,null,4,5]\nOutput: [1,2,3,null,null,4,5]\nExplanation: 序列化再反序列化之後，應得到同一棵樹。",
      "Input:  root = []\nOutput: []"
    ],
    constraints: [
      "樹的節點數量範圍是 [0, 10^4]",
      "-1000 <= Node.val <= 1000",
      "不可使用全域變數或靜態成員來儲存狀態，序列化函式必須是無狀態的"
    ],
    hints: [
      { level: 1, type: "concept", message: "字串裡必須同時記錄「節點的值」與「樹的結構」。想想看，只記錄值的話（例如只存前序走訪），能不能唯一還原出一棵樹？缺少了什麼資訊？" },
      { level: 2, type: "logic", message: "前序走訪（根、左、右）搭配「空節點標記」（例如 '#'）就能唯一決定一棵樹：每個節點先輸出自己的值，再輸出左子樹，再輸出右子樹，遇到空節點輸出一個特殊符號。節點之間用分隔符（例如逗號）隔開。" },
      { level: 3, type: "code-hint", message: "serialize：遞迴前序，空節點輸出 '#'，最後用 ',' 連接。deserialize：把字串 split(',') 之後放進一個迭代器（或用索引），遞迴讀取：讀到 '#' 回傳 None；否則建立節點，依序遞迴建立左子樹、右子樹。BFS 層序版本也是可行的做法。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef serialize(root):\n    # 回傳代表這棵樹的字串\n    pass\n\ndef deserialize(data):\n    # 由 serialize 產生的字串還原成二元樹，回傳根節點\n    pass\n",
    runner: {
      fn: "serialize",
      types: {"args":["tree"],"ret":"tree"},
      expr: "deserialize(serialize(a0))",
      cases: [
        { args: [[1,2,3,null,null,4,5]], expect: "[1,2,3,null,null,4,5]" },
        { args: [[]], expect: "[]" },
        { args: [[1]], expect: "[1]" },
        { args: [[1,2]], expect: "[1,2]" },
        { args: [[1,null,2,3]], expect: "[1,null,2,3]" },
        { args: [[5,4,7,3,null,2,null,-1,null,9]], expect: "[5,4,7,3,null,2,null,-1,null,9]" }
      ]
    }
  },
  {
    id: 572,
    title: "Subtree of Another Tree",
    slug: "subtree-of-another-tree",
    topic: "Tree",
    diff: "Easy",
    description: "給定兩棵二元樹 root 和 subRoot，如果 root 中存在一棵子樹，其結構與節點值都與 subRoot 完全相同，回傳 true，否則回傳 false。root 的子樹是指 root 中某個節點，連同它所有的後代節點所構成的樹（root 本身也算自己的子樹）。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [3,4,5,1,2], subRoot = [4,1,2]\nOutput: true",
      "Input:  root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]\nOutput: false\nExplanation: root 中以 4 為根的子樹多了一個節點 0，與 subRoot 不相同。"
    ],
    constraints: [
      "root 的節點數量範圍是 [1, 2000]",
      "subRoot 的節點數量範圍是 [1, 1000]",
      "-10^4 <= root.val, subRoot.val <= 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "這題可以拆成兩個小問題：①判斷兩棵樹是否「完全相同」（Same Tree）。②在 root 的每一個節點上，都試試看以它為根的子樹是否與 subRoot 相同。" },
      { level: 2, type: "logic", message: "寫一個輔助函式 same(a, b)（就是 Same Tree 的解法）。主函式：若 root 為空回傳 False；若 same(root, sub_root) 為真回傳 True；否則遞迴檢查 root 的左子樹或右子樹是否包含 sub_root。" },
      { level: 3, type: "code-hint", message: "is_subtree(root, sub)：return same(root, sub) or is_subtree(root.left, sub) or is_subtree(root.right, sub)（root 為 None 時回傳 False）。時間 O(m × n)。進階：可以把兩棵樹序列化成字串後做子字串比對（注意要加上分隔符與空節點標記，避免 12 與 2 之類的誤判）。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef is_subtree(root, sub_root):\n    # 回傳 root 是否包含與 sub_root 相同的子樹\n    pass\n",
    runner: {
      fn: "is_subtree",
      types: {"args":["tree","tree"]},
      cases: [
        { args: [[3,4,5,1,2],[4,1,2]], expect: "true" },
        { args: [[3,4,5,1,2,null,null,null,null,0],[4,1,2]], expect: "false" },
        { args: [[1,1],[1]], expect: "true" },
        { args: [[1,2,3],[3]], expect: "true" },
        { args: [[1,2,3],[2,1]], expect: "false" },
        { args: [[12],[2]], expect: "false" }
      ]
    }
  },
  {
    id: 105,
    title: "Construct Binary Tree from Preorder and Inorder Traversal",
    slug: "construct-binary-tree-from-preorder-and-inorder-traversal",
    topic: "Tree",
    diff: "Medium",
    description: "給定兩個整數陣列 preorder 和 inorder，其中 preorder 是一棵二元樹的前序走訪結果，inorder 是同一棵樹的中序走訪結果。請建構並回傳這棵二元樹的根節點。樹中所有節點值互不相同。\n\n【本站格式】preorder 與 inorder 以一般陣列傳入；請回傳 TreeNode 根節點，系統會把它轉成層序陣列比對（TreeNode 已內建，欄位 val、left、right）。",
    examples: [
      "Input:  preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]\nOutput: [3,9,20,null,null,15,7]",
      "Input:  preorder = [-1], inorder = [-1]\nOutput: [-1]"
    ],
    constraints: [
      "1 <= preorder.length <= 3000",
      "inorder.length == preorder.length",
      "-3000 <= preorder[i], inorder[i] <= 3000",
      "preorder 與 inorder 都沒有重複的值",
      "inorder 一定是同一棵樹的中序走訪，preorder 一定是其前序走訪"
    ],
    hints: [
      { level: 1, type: "concept", message: "前序走訪的第一個元素一定是整棵樹的根。拿到根之後，中序走訪裡「根的左邊」就是左子樹的所有節點，「根的右邊」就是右子樹的所有節點。" },
      { level: 2, type: "logic", message: "遞迴建樹：取出 preorder 的下一個值作為根；在 inorder 中找到它的位置 idx，idx 左邊的元素個數就是左子樹的大小。先建左子樹，再建右子樹（因為前序是「根、左、右」，依序消耗 preorder 即可）。" },
      { level: 3, type: "code-hint", message: "先用 Hash Map 記錄 inorder 中「值 → 索引」，避免每次線性搜尋。build(lo, hi) 表示處理 inorder[lo..hi]：若 lo > hi 回傳 None；root_val = preorder[pre_idx]，pre_idx += 1；mid = index[root_val]；root.left = build(lo, mid-1)；root.right = build(mid+1, hi)。注意一定要「先左後右」。時間 O(n)。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef build_tree(preorder, inorder):\n    # 回傳建構出的二元樹根節點\n    pass\n",
    runner: {
      fn: "build_tree",
      types: {"ret":"tree"},
      cases: [
        { args: [[3,9,20,15,7],[9,3,15,20,7]], expect: "[3,9,20,null,null,15,7]" },
        { args: [[-1],[-1]], expect: "[-1]" },
        { args: [[1,2],[2,1]], expect: "[1,2]" },
        { args: [[1,2],[1,2]], expect: "[1,null,2]" },
        { args: [[1,2,3],[3,2,1]], expect: "[1,2,null,3]" },
        { args: [[1,2,4,5,3,6,7],[4,2,5,1,6,3,7]], expect: "[1,2,3,4,5,6,7]" }
      ]
    }
  },
  {
    id: 98,
    title: "Validate Binary Search Tree",
    slug: "validate-binary-search-tree",
    topic: "Tree",
    diff: "Medium",
    description: "給定一棵二元樹的根節點 root，請判斷它是否是一棵有效的二元搜尋樹（BST）。有效 BST 的定義：①節點的左子樹只包含「小於」該節點值的節點 ②節點的右子樹只包含「大於」該節點值的節點 ③左右子樹本身也必須是二元搜尋樹。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [2,1,3]\nOutput: true",
      "Input:  root = [5,1,4,null,null,3,6]\nOutput: false\nExplanation: 根節點是 5，但右子樹裡有節點 3，比 5 小，違反 BST 的規則。"
    ],
    constraints: [
      "樹的節點數量範圍是 [1, 10^4]",
      "-2^31 <= Node.val <= 2^31 - 1"
    ],
    hints: [
      { level: 1, type: "concept", message: "只檢查「每個節點大於左孩子、小於右孩子」是不夠的！例如某個節點的右孩子的左孩子，必須同時大於祖先節點。所以每個節點需要知道的是「它被允許的值範圍」。" },
      { level: 2, type: "logic", message: "遞迴時傳下去一個合法區間 (low, high)：根節點的區間是 (−∞, +∞)；走到左孩子時，上界更新為父節點的值；走到右孩子時，下界更新為父節點的值。節點值必須嚴格落在 (low, high) 之內。" },
      { level: 3, type: "code-hint", message: "另一個等價做法：BST 的「中序走訪」結果一定是嚴格遞增的。所以可以做中序走訪並記錄前一個值 prev，只要當前值 <= prev 就不是 BST。邊界值測資（例如節點值剛好是 2^31 - 1）要注意不要用錯初始值。時間 O(n)。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef is_valid_bst(root):\n    # 回傳是否為有效的二元搜尋樹\n    pass\n",
    runner: {
      fn: "is_valid_bst",
      types: {"args":["tree"]},
      cases: [
        { args: [[2,1,3]], expect: "true" },
        { args: [[5,1,4,null,null,3,6]], expect: "false" },
        { args: [[1,1]], expect: "false" },
        { args: [[5,4,6,null,null,3,7]], expect: "false" },
        { args: [[2147483647]], expect: "true" },
        { args: [[3,1,5,0,2,4,6]], expect: "true" },
        { args: [[32,26,47,19,null,null,56,null,27]], expect: "false" }
      ]
    }
  },
  {
    id: 230,
    title: "Kth Smallest Element in a BST",
    slug: "kth-smallest-element-in-a-bst",
    topic: "Tree",
    diff: "Medium",
    description: "給定一棵二元搜尋樹（BST）的根節點 root 和一個整數 k，請回傳樹中所有節點值裡「第 k 小」的值（k 從 1 開始計算）。\n\n【本站格式】二元樹以 LeetCode 的層序陣列表示（null 代表空節點，空樹為 []）。系統會在呼叫你的函式前，把陣列轉成 TreeNode（欄位 val、left、right，已內建，不需自行定義）；若題目要求回傳樹，請回傳 TreeNode 根節點。",
    examples: [
      "Input:  root = [3,1,4,null,2], k = 1\nOutput: 1",
      "Input:  root = [5,3,6,2,4,null,null,1], k = 3\nOutput: 3"
    ],
    constraints: [
      "樹的節點數量為 n",
      "1 <= k <= n <= 10^4",
      "0 <= Node.val <= 10^4",
      "進階：如果 BST 會經常被修改（插入／刪除），而你需要頻繁地查詢第 k 小的值，你要如何優化？"
    ],
    hints: [
      { level: 1, type: "concept", message: "BST 有一個非常重要的性質：對它做「中序走訪」（左、根、右），得到的節點值是由小到大排序的。" },
      { level: 2, type: "logic", message: "做中序走訪，並計數走訪到第幾個節點；當計數到達 k 時，當前節點的值就是答案，可以提前結束，不用走完整棵樹。" },
      { level: 3, type: "code-hint", message: "迭代版：用堆疊模擬中序走訪——不斷往左走並把節點推入堆疊；無法再往左時彈出節點（這就是下一個最小值），計數 k 遞減；到 0 時回傳該節點的值；否則轉向它的右子樹。時間 O(h + k)。進階：可以讓每個節點額外記錄子樹大小，這樣就能像二分搜尋一樣在 O(h) 找到第 k 小。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef kth_smallest(root, k):\n    # 回傳 BST 中第 k 小的值\n    pass\n",
    runner: {
      fn: "kth_smallest",
      types: {"args":["tree","json"]},
      cases: [
        { args: [[3,1,4,null,2],1], expect: "1" },
        { args: [[5,3,6,2,4,null,null,1],3], expect: "3" },
        { args: [[1],1], expect: "1" },
        { args: [[2,1,3],2], expect: "2" },
        { args: [[2,1,3],3], expect: "3" },
        { args: [[5,3,6,2,4,null,null,1],6], expect: "6" }
      ]
    }
  },
  {
    id: 235,
    title: "Lowest Common Ancestor of a Binary Search Tree",
    slug: "lowest-common-ancestor-of-a-binary-search-tree",
    topic: "Tree",
    diff: "Medium",
    description: "給定一棵二元搜尋樹（BST）以及其中兩個節點，請找出這兩個節點的「最近共同祖先」（LCA）。LCA 的定義是：樹中同時擁有這兩個節點作為後代（一個節點也可以是它自己的後代）的、深度最大的節點。\n\n【本站格式】為了方便傳遞，p 與 q 以「節點的值」傳入（整數），請回傳最近共同祖先節點的「值」（整數）。樹中所有節點值互不相同，且 p、q 一定存在於樹中。\n\n【本站格式】二元搜尋樹以 LeetCode 的層序陣列表示（null 代表空節點），系統會轉成 TreeNode（欄位 val、left、right，已內建）。",
    examples: [
      "Input:  root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8\nOutput: 6\nExplanation: 2 與 8 的最近共同祖先是 6。",
      "Input:  root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4\nOutput: 2\nExplanation: 一個節點可以是自己的祖先，所以 2 與 4 的 LCA 是 2。"
    ],
    constraints: [
      "樹的節點數量範圍是 [2, 10^5]",
      "-10^9 <= Node.val <= 10^9",
      "所有 Node.val 互不相同",
      "p != q，且 p 與 q 都存在於 BST 中"
    ],
    hints: [
      { level: 1, type: "concept", message: "一般二元樹找 LCA 需要遍歷整棵樹，但這是 BST！BST 的「左小右大」性質能告訴你往哪個方向走。" },
      { level: 2, type: "logic", message: "從根節點出發：如果 p 與 q 都比目前節點小，LCA 一定在左子樹；如果都比目前節點大，LCA 在右子樹；否則（一個大一個小，或有一個等於目前節點），目前節點就是「分岔點」，也就是 LCA。" },
      { level: 3, type: "code-hint", message: "迭代版：while root：if p < root.val and q < root.val: root = root.left；elif p > root.val and q > root.val: root = root.right；else: return root.val。時間 O(h)、空間 O(1)。" }
    ],
    starter: "# TreeNode 已由系統提供：TreeNode(val, left, right)\ndef lowest_common_ancestor(root, p, q):\n    # p、q 是節點的值；回傳最近共同祖先節點的值\n    pass\n",
    runner: {
      fn: "lowest_common_ancestor",
      types: {"args":["tree","json","json"]},
      cases: [
        { args: [[6,2,8,0,4,7,9,null,null,3,5],2,8], expect: "6" },
        { args: [[6,2,8,0,4,7,9,null,null,3,5],2,4], expect: "2" },
        { args: [[2,1],2,1], expect: "2" },
        { args: [[6,2,8,0,4,7,9,null,null,3,5],3,5], expect: "4" },
        { args: [[6,2,8,0,4,7,9,null,null,3,5],0,5], expect: "2" },
        { args: [[6,2,8,0,4,7,9,null,null,3,5],7,9], expect: "8" }
      ]
    }
  },
  // --- Trie (3) ---
  {
    id: 208,
    title: "Implement Trie (Prefix Tree)",
    slug: "implement-trie-prefix-tree",
    topic: "Trie",
    diff: "Medium",
    description: "Trie（前綴樹）是一種用來高效儲存與檢索字串集合的樹狀資料結構，常用於自動完成與拼字檢查。請實作 Trie 類別：\n• Trie()：初始化一棵空的前綴樹。\n• insert(word)：把字串 word 插入前綴樹。\n• search(word)：如果 word 曾被插入前綴樹，回傳 true，否則回傳 false。\n• starts_with(prefix)：如果曾被插入的某個字串以 prefix 為前綴，回傳 true，否則回傳 false。\n\n【本站判題格式】這是設計題：系統會依序建立你的類別、再依測資給定的操作序列呼叫對應的方法（方法名稱一律使用 snake_case），並把每個操作的回傳值組成陣列比對（沒有回傳值的操作以 null 表示）。",
    examples: [
      "Input:  [\"Trie\",\"insert\",\"search\",\"search\",\"starts_with\",\"insert\",\"search\"]\n        [[],[\"apple\"],[\"apple\"],[\"app\"],[\"app\"],[\"app\"],[\"app\"]]\nOutput: [null,null,true,false,true,null,true]"
    ],
    constraints: [
      "1 <= word.length, prefix.length <= 2000",
      "word 與 prefix 只包含小寫英文字母",
      "insert、search、starts_with 的總呼叫次數最多 3 * 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "要快速判斷「某個字串或前綴是否存在」，可以把字串的每個字元當作樹的一條邊：共用相同前綴的字串，會共用樹上同一段路徑。" },
      { level: 2, type: "logic", message: "每個節點保存「子節點的映射」（字元 → 節點）以及一個布林值 is_end，表示「有某個單字剛好在這個節點結束」。insert 沿著字元一路往下建立缺少的節點；search 與 starts_with 都是沿著路徑往下走，差別只在於最後要不要檢查 is_end。" },
      { level: 3, type: "code-hint", message: "寫一個內部輔助方法 _find(s)：從根節點出發沿著 s 的字元往下走，走不下去就回傳 None，否則回傳最後的節點。search(word) = (node := _find(word)) is not None and node.is_end；starts_with(prefix) = _find(prefix) is not None。每個操作的時間是 O(字串長度)。" }
    ],
    starter: "class Trie:\n    def __init__(self):\n        pass\n\n    def insert(self, word):\n        pass\n\n    def search(self, word):\n        pass\n\n    def starts_with(self, prefix):\n        pass\n",
    runner: {
      fn: "Trie",
      mode: "ops",
      cases: [
        { ops: ["Trie","insert","search","search","starts_with","insert","search"], args: [[],["apple"],["apple"],["app"],["app"],["app"],["app"]], expect: "[null,null,true,false,true,null,true]" },
        { ops: ["Trie","search","starts_with","insert","starts_with","search"], args: [[],["a"],["a"],["a"],["a"],["a"]], expect: "[null,false,false,null,true,true]" },
        { ops: ["Trie","insert","insert","search","search","starts_with","starts_with","search"], args: [[],["car"],["card"],["car"],["card"],["ca"],["cat"],["care"]], expect: "[null,null,null,true,true,true,false,false]" },
        { ops: ["Trie","insert","starts_with","starts_with","search"], args: [[],["hello"],["hell"],["helloo"],["hell"]], expect: "[null,null,true,false,false]" }
      ]
    }
  },
  {
    id: 211,
    title: "Design Add and Search Words Data Structure",
    slug: "design-add-and-search-words-data-structure",
    topic: "Trie",
    diff: "Medium",
    description: "請設計一個資料結構，支援「新增單字」與「搜尋單字」。搜尋的字串可以包含萬用字元 '.'，它可以代表任何一個字母。請實作 WordDictionary 類別：\n• WordDictionary()：初始化物件。\n• add_word(word)：將 word 加入資料結構。\n• search(word)：如果資料結構中存在與 word 匹配的字串，回傳 true，否則回傳 false。word 中可能包含一些 '.'，每個 '.' 可以代表任何一個字母。\n\n【本站判題格式】這是設計題：系統會依序建立你的類別、再依測資給定的操作序列呼叫對應的方法（方法名稱一律使用 snake_case），並把每個操作的回傳值組成陣列比對（沒有回傳值的操作以 null 表示）。",
    examples: [
      "Input:  [\"WordDictionary\",\"add_word\",\"add_word\",\"add_word\",\"search\",\"search\",\"search\",\"search\"]\n        [[],[\"bad\"],[\"dad\"],[\"mad\"],[\"pad\"],[\"bad\"],[\".ad\"],[\"b..\"]]\nOutput: [null,null,null,null,false,true,true,true]"
    ],
    constraints: [
      "1 <= word.length <= 25",
      "add_word 的 word 只包含小寫英文字母",
      "search 的 word 只包含小寫英文字母與 '.'",
      "search 中最多有 2 個 '.'",
      "add_word 與 search 的總呼叫次數最多 10^4"
    ],
    hints: [
      { level: 1, type: "concept", message: "這題是 Trie 的延伸。單純的字串比對在遇到 '.' 時會有很多種可能，Trie 能幫你把「有哪些候選的下一個字母」組織起來。" },
      { level: 2, type: "logic", message: "把單字插入 Trie。搜尋時用遞迴 DFS：遇到一般字母就沿著對應的子節點往下；遇到 '.' 就「嘗試目前節點所有的子節點」，只要有任何一條路徑成功就回傳 true。走到字串結尾時，要檢查該節點是否為某個單字的結尾。" },
      { level: 3, type: "code-hint", message: "search 可以寫成 dfs(i, node)：若 i == len(word) 回傳 node.is_end；若 word[i] == '.' 則對 node 的每個子節點呼叫 dfs(i + 1, child) 並用 any() 彙整；否則若 word[i] 在 node 的子節點中就繼續往下，不在就回傳 false。因為最多 2 個 '.'，分支數有限，效率可接受。" }
    ],
    starter: "class WordDictionary:\n    def __init__(self):\n        pass\n\n    def add_word(self, word):\n        pass\n\n    def search(self, word):\n        pass\n",
    runner: {
      fn: "WordDictionary",
      mode: "ops",
      cases: [
        { ops: ["WordDictionary","add_word","add_word","add_word","search","search","search","search"], args: [[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]], expect: "[null,null,null,null,false,true,true,true]" },
        { ops: ["WordDictionary","add_word","search","search","search"], args: [[],["a"],["."],["a"],["aa"]], expect: "[null,null,true,true,false]" },
        { ops: ["WordDictionary","add_word","add_word","search","search","search","search"], args: [[],["at"],["and"],["a"],[".at"],["an."],["a.d."]], expect: "[null,null,null,false,false,true,false]" },
        { ops: ["WordDictionary","search","add_word","search","search"], args: [[],["a"],["abc"],["a.c"],["..."]], expect: "[null,false,null,true,true]" }
      ]
    }
  },
  {
    id: 212,
    title: "Word Search II",
    slug: "word-search-ii",
    topic: "Trie",
    diff: "Hard",
    description: "給定一個 m × n 的字元網格 board 和一個單字列表 words，請回傳網格中「所有出現過」的單字。每個單字必須由「依序相鄰」的格子（水平或垂直相鄰）中的字母組成，且同一個單字在一條路徑中不能重複使用同一個格子。\n\n【本站判題規則】請把結果依字典序由小到大排序後回傳，每個單字只出現一次。",
    examples: [
      "Input:  board = [[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], words = [\"oath\",\"pea\",\"eat\",\"rain\"]\nOutput: [\"eat\",\"oath\"]",
      "Input:  board = [[\"a\",\"b\"],[\"c\",\"d\"]], words = [\"abcb\"]\nOutput: []"
    ],
    constraints: [
      "m == board.length，n == board[i].length",
      "1 <= m, n <= 12",
      "board[i][j] 是小寫英文字母",
      "1 <= words.length <= 3 * 10^4",
      "1 <= words[i].length <= 10",
      "words[i] 只包含小寫英文字母",
      "words 中所有字串互不相同"
    ],
    hints: [
      { level: 1, type: "concept", message: "如果對每個單字各做一次 Word Search（DFS），單字很多時會非常慢，因為相同的前綴被重複搜尋了很多次。能不能讓所有單字「共用」搜尋過程？" },
      { level: 2, type: "logic", message: "把所有單字建成一棵 Trie，然後只做一輪 DFS：從網格的每個格子出發，沿著 Trie 同步往下走。如果目前的路徑在 Trie 中已經沒有對應的子節點，立刻剪枝（不用再往下搜）。走到某個標記為「單字結尾」的節點，就找到了一個答案。" },
      { level: 3, type: "code-hint", message: "DFS(i, j, node)：取 c = board[i][j]，若 c 不在 node 的子節點中就返回；移到子節點 nxt，若 nxt 有單字就加入答案集合（可以順手清掉標記避免重複加入）；暫時把格子標記為已訪問，往四個方向遞迴，最後還原。進階剪枝：若某個 Trie 節點的子樹已經沒有剩餘單字，就把它從父節點刪掉。最後把答案排序。" }
    ],
    starter: "def find_words(board, words):\n    # 回傳 board 中出現過的單字，依字典序排序\n    pass\n",
    runner: {
      fn: "find_words",
      cases: [
        { args: [[["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]],["oath","pea","eat","rain"]], expect: "[\"eat\",\"oath\"]" },
        { args: [[["a","b"],["c","d"]],["abcb"]], expect: "[]" },
        { args: [[["a"]],["a"]], expect: "[\"a\"]" },
        { args: [[["a","a"]],["aaa"]], expect: "[]" },
        { args: [[["a","b"],["a","a"]],["aba","baa","bab","aaab","aaa","aaaa","aaba"]], expect: "[\"aaa\",\"aaab\",\"aaba\",\"aba\",\"baa\"]" },
        { args: [[["a","b","c"],["a","e","d"],["a","f","g"]],["abcdefg","gfedcbaaa","eaabcdgfa","befa","dgc","ade"]], expect: "[\"abcdefg\",\"befa\",\"eaabcdgfa\",\"gfedcbaaa\"]" }
      ]
    }
  },
  // --- Heap (2) ---
  {
    id: 347,
    title: "Top K Frequent Elements",
    slug: "top-k-frequent-elements",
    topic: "Heap",
    diff: "Medium",
    description: "給定一個整數陣列 nums 和一個整數 k，請回傳出現頻率最高的前 k 個元素。測資保證答案是唯一的。\n\n【本站判題規則】請把結果由小到大排序後回傳。",
    examples: [
      "Input:  nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]",
      "Input:  nums = [1], k = 1\nOutput: [1]"
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
      "k 的範圍是 [1, 陣列中不同元素的個數]",
      "保證答案是唯一的",
      "進階：演算法的時間複雜度必須優於 O(n log n)。"
    ],
    hints: [
      { level: 1, type: "concept", message: "第一步一定是統計每個數字出現的次數。接下來的問題是：如何從「（數字, 次數）」中，挑出次數最多的前 k 個，而不用把全部排序？" },
      { level: 2, type: "logic", message: "兩種優於 O(n log n) 的思路：①用大小為 k 的「最小堆」，堆裡始終保留目前頻率最高的 k 個，容量超過 k 就彈出頻率最小的，時間 O(n log k)。②桶排序：頻率最大不會超過 n，開 n + 1 個桶，第 i 個桶放「出現 i 次」的數字，從最大的桶往小的桶收集直到湊滿 k 個，時間 O(n)。" },
      { level: 3, type: "code-hint", message: "桶排序：count = Counter(nums)；buckets = [[] for _ in range(len(nums) + 1)]；for 數字, 次數 in count.items()：buckets[次數].append(數字)；然後從 i = n 往 1 走訪，把桶中的數字依序加入結果，湊滿 k 個就停。別忘了最後依本站規則排序。" }
    ],
    starter: "def top_k_frequent(nums, k):\n    # 回傳出現頻率最高的 k 個元素，由小到大排序\n    pass\n",
    runner: {
      fn: "top_k_frequent",
      cases: [
        { args: [[1,1,1,2,2,3],2], expect: "[1,2]" },
        { args: [[1],1], expect: "[1]" },
        { args: [[4,1,-1,2,-1,2,3],2], expect: "[-1,2]" },
        { args: [[5,5,5,3,3,1],1], expect: "[5]" },
        { args: [[1,2],2], expect: "[1,2]" },
        { args: [[3,0,1,0],1], expect: "[0]" }
      ]
    }
  },
  {
    id: 295,
    title: "Find Median from Data Stream",
    slug: "find-median-from-data-stream",
    topic: "Heap",
    diff: "Hard",
    description: "中位數是有序整數列表中位於中間的那個數；如果列表長度為偶數，中位數是中間兩個數的平均值。請實作 MedianFinder 類別：\n• MedianFinder()：初始化物件。\n• add_num(num)：把資料流中的整數 num 加入資料結構。\n• find_median()：回傳目前所有元素的中位數（誤差在 10^-5 之內的答案都會被接受）。\n\n【本站判題格式】這是設計題：系統會依序建立你的類別、再依測資給定的操作序列呼叫對應的方法（方法名稱一律使用 snake_case），並把每個操作的回傳值組成陣列比對（沒有回傳值的操作以 null 表示）。 回傳值若為整數值（如 2.0）會被視為 2。",
    examples: [
      "Input:  [\"MedianFinder\",\"add_num\",\"add_num\",\"find_median\",\"add_num\",\"find_median\"]\n        [[],[1],[2],[],[3],[]]\nOutput: [null,null,null,1.5,null,2]\nExplanation: 加入 1、2 之後中位數是 (1+2)/2 = 1.5；再加入 3 之後中位數是 2。"
    ],
    constraints: [
      "-10^5 <= num <= 10^5",
      "呼叫 find_median 時，資料結構中至少有一個元素",
      "add_num 與 find_median 的總呼叫次數最多 5 * 10^4",
      "進階：如果資料流中所有數字都在 [0, 100] 內，你要如何優化？"
    ],
    hints: [
      { level: 1, type: "concept", message: "每次都排序再取中間值太慢（O(n log n)）。想想看，我們真正需要知道的只有「中間的那一個（或兩個）數」，不需要整個序列完全排序。" },
      { level: 2, type: "logic", message: "把資料分成兩半：較小的一半放進「最大堆」（堆頂是這一半的最大值），較大的一半放進「最小堆」（堆頂是這一半的最小值）。兩個堆的大小始終保持相等或相差 1，中位數就直接由兩個堆頂決定。" },
      { level: 3, type: "code-hint", message: "Python 的 heapq 只有最小堆，最大堆的做法是存入「負值」。add_num：先把 num 推入 small（存 −num），再把 small 的堆頂搬到 large，若 large 比 small 大就再搬一個回來，以維持平衡。find_median：兩堆大小相同則取兩個堆頂平均；否則取元素較多的那個堆的堆頂。add_num 為 O(log n)，find_median 為 O(1)。" }
    ],
    starter: "class MedianFinder:\n    def __init__(self):\n        pass\n\n    def add_num(self, num):\n        pass\n\n    def find_median(self):\n        pass\n",
    runner: {
      fn: "MedianFinder",
      mode: "ops",
      cases: [
        { ops: ["MedianFinder","add_num","add_num","find_median","add_num","find_median"], args: [[],[1],[2],[],[3],[]], expect: "[null,null,null,1.5,null,2]" },
        { ops: ["MedianFinder","add_num","find_median"], args: [[],[-1],[]], expect: "[null,null,-1]" },
        { ops: ["MedianFinder","add_num","add_num","add_num","add_num","find_median","add_num","find_median"], args: [[],[6],[10],[2],[6],[],[5],[]], expect: "[null,null,null,null,null,6,null,6]" },
        { ops: ["MedianFinder","add_num","add_num","find_median","add_num","find_median","add_num","find_median"], args: [[],[-1],[-2],[],[-3],[],[-4],[]], expect: "[null,null,null,-1.5,null,-2,null,-2.5]" },
        { ops: ["MedianFinder","add_num","add_num","add_num","find_median","add_num","add_num","find_median"], args: [[],[0],[0],[0],[],[100000],[-100000],[]], expect: "[null,null,null,null,0,null,null,0]" }
      ]
    }
  }
];
