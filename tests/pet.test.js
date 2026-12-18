// 陪伴寵物的行為測試（jsdom）。用法：
//   npm i jsdom                      （裝在專案外的任何資料夾都可以）
//   NODE_PATH=<裝了 jsdom 的資料夾>/node_modules node tests/pet.test.js
const { JSDOM } = require("jsdom");
const fs = require("fs");
const root = require("path").join(__dirname, "..") + "/";
function mk(page, pre) {
  let html = fs.readFileSync(root + page.split("?")[0], "utf8");
  html = html.replace(/<script src="assets\/data\/questions.js"><\/script>/, "<script>" + fs.readFileSync(root + "assets/data/questions.js", "utf8") + "</script>");
  html = html.replace(/<script src="assets\/js\/pet.js"><\/script>/, "<script>" + fs.readFileSync(root + "assets/js/pet.js", "utf8") + "</script>");
  html = html.replace(/<script src="https:[^>]*><\/script>/g, "");
  return new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true, url: "http://localhost/" + page, beforeParse(w) { if (pre) pre(w); } });
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const txt = (d) => { const c = d.querySelector(".pet-cloud"); return c && !c.hidden ? c.querySelector(".pet-cloud-text").textContent : null; };
let fails = 0;
const ok = (name, cond, extra) => { if (!cond) fails++; console.log((cond ? "PASS " : "FAIL ") + name + (extra ? "  → " + extra : "")); };
(async () => {
  const A = mk("index.html"), d = A.window.document, w = A.window;
  await sleep(60);
  ok("首頁載入後寵物打招呼", !!txt(d), txt(d));
  ok("寵物與設定齒輪存在", !!d.querySelector(".pet-body") && !!d.querySelector(".pet-gear"));
  const chk = d.querySelector('.status-check[data-id="1"]'); chk.click(); chk.dispatchEvent(new w.Event("change", { bubbles: true }));
  ok("第一題完成→里程碑台詞", /1 題/.test(txt(d) || ""), txt(d));
  d.querySelector('.star-btn[data-id="15"]').click();
  ok("標星有反應", !!txt(d), txt(d));
  const body = d.querySelector(".pet-body");
  const pe = (t, x, y) => { const e = new w.Event(t, { bubbles: true }); e.clientX = x; e.clientY = y; e.pointerId = 1; return e; };
  body.dispatchEvent(pe("pointerdown", 100, 100)); body.dispatchEvent(pe("pointerup", 100, 100));
  ok("點一下會回應", !!txt(d), txt(d));
  body.dispatchEvent(pe("pointerdown", 500, 500)); body.dispatchEvent(pe("pointermove", 460, 470)); body.dispatchEvent(pe("pointerup", 460, 470));
  const pos = JSON.parse(w.localStorage.getItem("blind75_pet")).pos;
  ok("拖曳後位置被記住", pos && typeof pos.r === "number", JSON.stringify(pos));
  d.querySelector(".pet-gear").click();
  ok("設定選單可開啟", !d.querySelector(".pet-menu").hidden);
  d.querySelector('#pet-personality button[data-v="sassy"]').click();
  ok("切換毒舌並儲存", JSON.parse(w.localStorage.getItem("blind75_pet")).personality === "sassy" && d.querySelector(".pet-cloud").classList.contains("is-sassy"), txt(d));
  const nm = d.querySelector("#pet-name"); nm.value = "麻糬"; nm.dispatchEvent(new w.Event("change"));
  ok("改名後台詞使用新名字", /麻糬/.test(txt(d) || ""), txt(d));
  const fr = d.querySelector("#pet-freq"); fr.value = "quiet"; fr.dispatchEvent(new w.Event("change"));
  const before = txt(d); w.Pet.react("star");
  ok("安靜模式下一般事件不說話", txt(d) === before, txt(d));
  w.Pet.react("run_pass", { pass: 3, total: 3 });
  ok("安靜模式下重要事件仍會說話", txt(d) !== before, txt(d));
  d.querySelector("#pet-hide").click();
  ok("可隱藏並留下叫出按鈕", body.hidden && !d.querySelector(".pet-restore").hidden);
  d.querySelector(".pet-restore").click();
  ok("可重新叫出", !body.hidden && JSON.parse(w.localStorage.getItem("blind75_pet")).on === true);

  const B = mk("question.html?id=15", (ww) => ww.localStorage.setItem("blind75_starred", "[15]")), d2 = B.window.document, w2 = B.window;
  await sleep(100);
  ok("進入標星題→對應台詞", /星號/.test(txt(d2) || ""), txt(d2));
  w2.Pet.react("run_fail", { pass: 3, total: 6 }); ok("測資失敗有反應", !!txt(d2), txt(d2));
  w2.Pet.react("run_pass", { pass: 6, total: 6 }); ok("測資通過有反應", !!txt(d2), txt(d2));
  w2.Pet.react("timer_warn"); ok("剩 5 分鐘有提醒", !!txt(d2), txt(d2));
  w2.Pet.mute(60000); const prev = txt(d2); w2.Pet.react("hint", { level: 1 });
  ok("錄影靜音中，一般事件不打擾", txt(d2) === prev);

  const L = w2.Pet._lines; let bad = 0;
  for (const p in L) for (const k in L[p]) L[p][k].forEach((s) => (s.match(/\{(\w+)\}/g) || []).forEach((x) => { if (!["{name}", "{n}", "{s}", "{pass}", "{total}", "{title}"].includes(x)) bad++; }));
  ok("兩種個性的台詞事件一致", Object.keys(L.warm).sort().join() === Object.keys(L.sassy).sort().join());
  ok("台詞沒有未知的佔位符", bad === 0);
  console.log(fails ? `\n${fails} 項失敗` : "\n全部通過");
  process.exit(fails ? 1 : 0);
})();
