# Blind 75 陪練系統

> 不給解答，只給方向。一個能「陪你刷題」的 LeetCode Blind 75 練習網站：
> 面試倒數計時、漸進式提示、瀏覽器內直接跑測資、Feynman 錄影檢討，還有一隻會在旁邊跟你說話的白色博美犬 🐶

純 HTML / CSS / Vanilla JavaScript，**沒有後端、沒有建置步驟、不需要安裝任何套件**。所有資料（進度、星號、程式草稿）都只存在你自己的瀏覽器裡。

<!-- 之後可以在這裡放截圖，例如：
![首頁](docs/screenshot-index.png)
![題目頁](docs/screenshot-question.png)
-->

## 功能

**刷題**
- 📋 **75 題完整題庫**：每題都有中文題目敘述、範例、限制條件、三層漸進式提示（概念 → 邏輯 → 程式碼方向，絕不直接給完整解答）
- ⌨️ **Code Sandbox**：CodeMirror 編輯器 + Python（Pyodide）在瀏覽器本機判題，一鍵跑測資並顯示每筆 pass / fail，程式草稿自動保存
- ⏱️ **面試倒數計時器**：15 / 25 / 40 分鐘，剩 5 分鐘警示、超時變紅
- 🎥 **Feynman 錄影檢討室**：用 WebRTC 錄下你講解思路的過程，可下載回看
- 🤖 **AI 夥伴（選用）**：填入 [OpenRouter](https://openrouter.ai) 金鑰後可對話式引導；不設定也完全不影響其他功能

**進度管理**
- ✅ 完成勾選、分類進度、成就徽章
- ⭐ **標星待複習**：遇到不太會的題目先標星，之後用「待複習」篩選一眼看到
- 💾 **匯出／匯入進度**：備份成 JSON 檔（不含 AI 金鑰與對話紀錄），換瀏覽器也能還原

**陪伴**
- 🐶 **Q 版博美犬**：會在你進題目、看提示、跑測資、計時警示、完成題目時用雲朵對話框跟你說話
- 🌷😼 **兩種個性可切換**：暖心（鼓勵型）／毒舌（吐槽型），可改名字、調整話量、拖曳位置、隱藏
- 完全在前端運作，台詞預先寫好，**不需要 API**

## 快速開始

不需要安裝任何東西。在專案資料夾開一個本機伺服器即可：

```bash
cd blind75_companion
python3 -m http.server 8000
```

然後用瀏覽器開 <http://localhost:8000>。

為什麼不直接雙擊 `index.html`？部分瀏覽器會限制 `file://` 的 Web Worker 與攝影機／麥克風權限（錄影功能需要 `https` 或 `localhost`）。

> **網路需求**：首次執行判題時，會從 CDN 下載約 10 MB 的 Python 引擎（Pyodide），之後走瀏覽器快取。CodeMirror 也來自 CDN。

## 使用方式

1. 在首頁挑一題（可搜尋、依狀態篩選）。
2. 進入題目頁，按 **Start** 開始倒數，先自己想。
3. 卡住時按「取得提示」，由淺到深最多三層。
4. 在 Sandbox 寫 Python，按「▶ 執行測資」。
5. 全部通過後，到錄影室用自己的話把思路講一遍，最後按「我解出來了」。
6. 不太會的題目隨時點標題旁的 ☆，之後在首頁用「★ 待複習」回頭看。

## 題庫

| 分類 | 題數 | | 難度 | 題數 |
|---|---|---|---|---|
| Array | 10 | | Easy | 19 |
| String | 10 | | Medium | 49 |
| Tree | 11 | | Hard | 7 |
| DP | 11 | | | |
| Graph | 8 | | | |
| Linked List | 6 | | | |
| Binary / Interval | 5 / 5 | | | |
| Matrix | 4 | | | |
| Trie | 3 | | | |
| Heap | 2 | | | |

共 75 題。題目敘述與提示皆為本專案以中文自行撰寫，測資的預期答案由參考解產生，並以暴力解或標準解交叉驗證。

## 專案結構

```
├── index.html               # 首頁：進度總覽、搜尋、篩選、匯出匯入
├── question.html            # 單一題目頁（?id=題號），所有題目共用同一份版面
├── AGENTS.md                # 開發規則與資料格式（給 AI 與開發者）
├── assets/
│   ├── css/
│   │   ├── style.css        # 全域樣式（深色主題）
│   │   └── pet.css          # 陪伴寵物樣式
│   ├── js/
│   │   └── pet.js           # 陪伴寵物邏輯與台詞庫
│   └── data/
│       └── questions.js     # 題庫（單一資料來源，75 題）
├── tests/
│   └── pet.test.js          # 寵物行為測試（jsdom）
└── templates/               # 已停用的舊範本，僅供歷史參考
```

核心設計是**資料驅動**：版面只有 `question.html` 一份，題目內容全部在 `questions.js`。

## 新增或修改題目

在 `assets/data/questions.js` 找到對應 `id` 的條目，補齊以下欄位即上架：

| 欄位 | 說明 |
|---|---|
| `description` / `examples` / `constraints` | 題目敘述、範例（字串陣列）、限制條件 |
| `hints` | 三層提示 `{ level, type: "concept" \| "logic" \| "code-hint", message }`，不可直接給完整解答 |
| `starter` | Python 起始骨架（函式名用 snake_case） |
| `runner` | `{ fn, cases: [{ args, expect }] }`，`expect` 是回傳值的緊湊 JSON 字串（無空格） |

判題是**字串完全比對**，所以答案有多種合法寫法的題目，要在題目敘述訂出排序或取捨規則（例如「由小到大排序」）。

鏈結串列、二元樹、圖與設計題（Trie、MedianFinder 等）使用進階的 `runner` 欄位（`types`、`expr`、`mode: "ops"`），系統已內建 `ListNode`、`TreeNode`、`Node`。完整格式請見 [AGENTS.md](AGENTS.md)。

## 測試

寵物的行為測試使用 jsdom：

```bash
npm i jsdom                                   # 可以裝在專案外的任何資料夾
NODE_PATH=<裝了 jsdom 的資料夾>/node_modules node tests/pet.test.js
```

## 隱私與資料

- 沒有任何資料會上傳到伺服器；進度、星號、程式草稿、寵物設定都存在瀏覽器的 `localStorage`。
- 因此**換瀏覽器、清除瀏覽資料或使用無痕模式，進度會消失**。請定期用首頁的「⬇ 匯出進度」備份。
- AI 夥伴的 OpenRouter 金鑰只存在你自己的瀏覽器，不會被匯出，也不會傳給本專案以外的任何人；對話內容會送到你設定的 OpenRouter 服務。

## 部署到 GitHub Pages

這是純靜態網站，可以直接用 GitHub Pages：

1. 把專案推上 GitHub。
2. 到儲存庫的 **Settings → Pages**。
3. **Source** 選 `Deploy from a branch`，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
4. 等一兩分鐘，網址會是 `https://<你的帳號>.github.io/<儲存庫名稱>/`。

GitHub Pages 是 `https`，錄影功能可以正常使用。

## 技術棧

HTML / CSS / Vanilla JavaScript · [Pyodide](https://pyodide.org)（Python in WebAssembly，跑在 Web Worker 中，逾時自動中止）· [CodeMirror 5](https://codemirror.net) · WebRTC `MediaRecorder` · `localStorage` · 選用 [OpenRouter](https://openrouter.ai)

## 已知限制

- 判題只檢查輸出是否正確，**不檢查時間複雜度**（例如要求 O(log n) 的題目，線性解法也能通過）。
- 錄影使用 `video/webm`，部分瀏覽器（例如較舊的 Safari）可能不支援。
- AI 夥伴依賴第三方（OpenRouter）服務，免費模型可能不穩；沒有金鑰或服務失敗時，仍可使用三層靜態提示。
- 版面以桌面瀏覽器為主，手機版尚未仔細調整。
- 進度只存在單一瀏覽器，沒有跨裝置同步。

## Roadmap

- [ ] 每題紀錄（用時、提示次數、執行次數）與統計
- [ ] 判題強化：`print` 輸出面板、自訂輸入、效能測資
- [ ] 模擬面試模式（隨機抽題、鎖住提示、結束報告）
- [ ] 間隔複習（3 / 7 / 14 天）
- [ ] 錄影的 AI 檢討、通過後的 AI Code Review

## 致謝與聲明

- 題單來自社群整理的 [Blind 75](https://www.teamblind.com/post/New-Year-Gift---Curated-List-of-Top-75-LeetCode-Questions-to-Save-Your-Time-OaM1orEU)；題目原始版權屬於 [LeetCode](https://leetcode.com)。本專案的題目敘述為自行改寫的中文版本，僅供個人學習，與 LeetCode 沒有任何關聯。
- 部分題目（如 252、253、261、269、271、323）原本屬於 LeetCode 付費題，本專案以自行撰寫的描述與測資取代。
- 陪伴寵物的角色為本專案原創繪製。
