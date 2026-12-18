# Blind 75 陪練系統 - AI 開發指南 (AGENTS.md)

## 🎯 專案目的
這是一個針對 LeetCode "Blind 75" 題單所設計的解題陪練網站，也是未來「生成式 AI 期末專案」的前端 MVP。
核心價值在於透過「**虛擬夥伴漸進式引導**」、「**面試倒數計時器**」與「**Feynman Technique 視訊錄影檢討**」，提供最高效的沉浸式刷題與模擬面試體驗。

## 🎨 整體風格與 UI 規範
- **視覺風格**：深色模式 (Dark Mode)，營造科技感與專注解題的氛圍。
- **排版結構 (雙欄佈局)**：
  - **左側 (Question Panel)**：
    - 上方：**計時器控制列** (Start / Pause / Reset，模擬面試時間壓力)。
    - 下方：題目描述、輸入輸出範例。
  - **右側 (Companion & Review Panel)**：
    - 上方：**虛擬夥伴對話框** (點擊按鈕獲取漸進式提示)。
    - 下方：**解題錄影檢討室** (呼叫 WebRTC API 錄下解題思路並可下載)。
- **技術棧**：純 HTML / CSS / Vanilla JavaScript。

## 📁 檔案命名與目錄放置規則
/
├── index.html                        # 網站首頁（進度表，讀取 questions.js 渲染）
├── question.html                     # 單一題目頁（以 ?id=題號 渲染對應題目）
├── AGENTS.md                         # 開發規則與指南
└── assets/
    ├── css/style.css                 # 全域樣式表
    ├── css/pet.css                   # 陪伴寵物（Q 版博美犬）樣式
    ├── js/pet.js                     # 陪伴寵物邏輯＋台詞庫（暖心／毒舌兩種個性）
    └── data/questions.js             # 題庫資料（單一資料來源，75 題目錄＋內容）

※ templates/question_template.html 已停用，僅保留作歷史參考。
※ 不再採用「一題一 HTML 檔」架構：版面只維護 question.html 一份，
  新增題目＝在 questions.js 補一筆資料。

## 🤖 AI 新增內容與修改規則 (SOP)
當要求「新增題目／補齊題目」時，AI 必須嚴格執行：
1. **定位資料**：在 `assets/data/questions.js` 中找到對應 `id` 的條目
   （未上架的題目只有基本欄位 id/title/slug/topic/diff）。
2. **補齊欄位**：
   - `description`：題目敘述（純文字）
   - `examples`：字串陣列，每筆為一段 Input/Output/Explanation
   - `constraints`：限制條件字串陣列
3. **生成漸進式提示 (JSON)**：
   `hints` 陣列需含 3 個層級 `{ "level": 1|2|3, "type": "concept|logic|code-hint", "message": "..." }`。
   **嚴禁直接給出完整解答程式碼**。
4. **判題設定（選填但強烈建議，執行語言為 Python）**：
   - `starter`：Code Sandbox 的 Python 起始骨架字串（函式名採 snake_case）
   - `runner`：`{ "fn": "Python函式名", "cases": [{ "args": [引數...], "expect": "預期輸出之緊湊 JSON 字串（無空格）" }] }`
   有 runner 的題目才能在站內一鍵執行測資並顯示 pass/fail（引擎：Pyodide Web Worker）。
   進階 runner 欄位（皆為選填，由 question.html 的 Python 前置程式處理）：
   - `types.args`：每個引數的轉換型別，`json`（預設）｜`list`（陣列→ListNode）｜`cyclelist`（`{vals,pos}`→可能有環的 ListNode）｜`listarr`（陣列的陣列→ListNode 陣列）｜`tree`（LeetCode 層序陣列含 null→TreeNode）｜`graph`（鄰接表→Node）
   - `types.ret`：回傳值轉換型別，`json`（預設）｜`list`｜`tree`｜`graph`，轉回 JSON 後與 `expect` 字串比對
   - `expr`：自訂 Python 運算式取代 `fn(*args)`，可用 `a0,a1…`（轉換後引數）與 `raw`（原始 JSON 引數），例如 `decode(encode(a0))` 做往返測試
   - `mode: "ops"`：設計題（Trie、MedianFinder…）。`fn` 為類別名稱，每筆測資為 `{ ops: ["類別名","方法1",…], args: [[建構子引數],[方法1引數],…], expect }`，結果為各操作回傳值陣列（無回傳為 null；整數值的浮點數會被視為整數）
   - 系統已內建 `ListNode`、`TreeNode`、`Node` 類別與 `heapq/collections/itertools/bisect/math/functools`
   - 判題為字串完全比對；若答案有多種合法寫法，需在題目敘述訂定排序／取捨規則（例如「由小到大排序」「取字典序最小」）
5. **無需其他檔案**：首頁連結與題目頁自動讀取資料，補齊資料即完成上架。

※ 站內功能：面試倒數計時、三層靜態提示（保底）、AI 對話夥伴（於 ⚙️ 設定
  OpenRouter key，存 localStorage，未設定僅用靜態提示）、
  Code Sandbox（CodeMirror + Pyodide 於 Web Worker 本地判題＋per-題草稿，首次執行
  會從 CDN 載入約 10MB Python 引擎）、Feynman 錄影室。

## 🐶 陪伴寵物（assets/js/pet.js）
- 純前端、不需要 API。Q 版博美犬（原創 SVG）固定在右下角，可拖曳、點擊互動，雲朵對話框偶爾跳出。
- 個性可切換（🌷 暖心／😼 毒舌）、可改名字、話量（多話／普通／安靜）、可隱藏；設定存在 localStorage `blind75_pet`。
- 各頁面透過 `Pet.react("事件", {參數})` 通知它（不存在時被 try/catch 略過）。事件：home、enter、hint、timer_start/timer_warn/timer_last/timer_over、run_pass/run_fail/run_error、solved/check（含里程碑判斷）、star/unstar、record_start/record_stop、export_done/import_done。
- 新增台詞：在 `LINES.warm` 與 `LINES.sassy` **兩邊同一個 key** 補上；佔位符僅限 `{name} {n} {s} {title} {pass} {total}`。新增事件還要在 `EVENTS` 表登記優先度（pri）與表情（mood）。
- 錄影時呼叫 `Pet.mute()`，只有被戳才會回應；結束時 `Pet.unmute()`。
- 測試：`npm i jsdom` 後執行 `NODE_PATH=<node_modules 上層> node tests/pet.test.js`。
