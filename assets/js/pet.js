/* ==========================================================================
   Q 版博美犬陪伴寵物
   - 純前端、不需要任何 API；台詞預先寫好（暖心／毒舌兩種個性可切換）
   - 各頁面用 Pet.react("事件名稱", { 參數 }) 通知它，它會自己決定要不要說話
   - 設定存在 localStorage：blind75_pet
   ========================================================================== */
(function () {
  "use strict";

  var SETTINGS_KEY = "blind75_pet";
  var MILESTONES = [1, 5, 10, 25, 38, 50, 60, 75];

  /* ---------- 設定 ---------- */
  var DEFAULTS = { on: true, personality: "warm", freq: "normal", name: "波波", pos: null };
  var settings = load();
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
      var o = {};
      for (var k in DEFAULTS) o[k] = s[k] === undefined ? DEFAULTS[k] : s[k];
      if (o.personality !== "warm" && o.personality !== "sassy") o.personality = "warm";
      if (["chatty", "normal", "quiet"].indexOf(o.freq) < 0) o.freq = "normal";
      o.name = String(o.name || "波波").slice(0, 8);
      return o;
    } catch (e) { return JSON.parse(JSON.stringify(DEFAULTS)); }
  }
  function save() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ } }

  /* ---------- 台詞庫 ----------
     佔位符：{name}寵物名字｜{n} 已解題數｜{s} 標星題數｜{title} 題名｜{pass}/{total} 通過／總測資 */
  var LINES = {
    warm: {
      home_new: ["嗨嗨～我是{name}！今天從哪一題開始呢？先挑一題 Easy 暖暖身吧 🐾", "歡迎來到 Blind 75！我會一直在旁邊陪你，一題一題慢慢來～"],
      home_back: ["歡迎回來！你已經解出 {n} 題了，真的很棒！今天也一起加油 🐶", "{name}等你好久啦～目前 {n} 題，繼續保持節奏！"],
      home_stars: ["對了，你有 {s} 題標了星號還沒處理，要不要今天挑一題回頭複習？⭐", "星號清單裡有 {s} 題在等你，不急，一題一題把它們搞懂就好～"],
      home_done: ["75 題全部解完了！！你是最棒的，{name}為你驕傲到尾巴停不下來！🎉"],
      enter_Easy: ["這題是 Easy，穩穩的來～先在腦中講一遍思路再動手 ✍️", "Easy 題最適合練「講清楚」，邊寫邊說出來吧！"],
      enter_Medium: ["Medium 登場！先別急著寫，想想有沒有見過類似的模式？", "這題有點份量，需要的話隨時點提示，不丟臉的～"],
      enter_Hard: ["Hard 題耶！挑戰成功很好，卡住也完全正常，慢慢拆解它 💪", "這題很硬，但你拆得動的。先從最小的例子開始想吧！"],
      enter_solved: ["這題你解過囉，是回來複習的嗎？很棒的習慣！", "老朋友又見面了～看看這次能不能更快更簡潔？"],
      enter_starred: ["這題你標過星號，今天就來把它徹底搞懂吧 ⭐", "星號題！之前覺得不太會，這次我們一起拆開它。"],
      hint1: ["第一層提示是方向，不是答案，想一想再往下寫～", "好的開始！先用這個方向想想看。"],
      hint2: ["第二層了，已經很具體囉，試著把它變成程式。", "有想法了嗎？這層提示基本上就是解法的骨架。"],
      hint3: ["用到第三層也沒關係，重點是你最後真的看懂了。", "這已經很接近答案了，動手寫寫看，寫完再回頭想為什麼。"],
      timer_start: ["計時開始！深呼吸，我在旁邊看著你 ⏱️", "開始囉！記得邊想邊說出來，面試官最愛聽思路。"],
      timer_warn: ["剩 5 分鐘囉！先把能跑的版本寫出來，再慢慢優化。", "還有 5 分鐘，先求有再求好，加油！"],
      timer_last: ["最後 1 分鐘！快整理一下目前的想法，把複雜度說出來也算分。"],
      timer_over: ["時間到～沒關係，正式面試也會這樣。回頭看看卡在哪裡，那就是今天的收穫。", "時間到囉。這不是失敗，是知道自己還差哪裡了 🌱"],
      run_pass: ["全部通過！！太厲害了，快去錄影室講一遍思路吧 🎉", "{pass} / {total} 全過！你的邏輯很紮實 ✨", "耶～通過！記得想想還有沒有更好的做法喔。"],
      run_fail: ["{pass} / {total} 通過，只差一點點！看看沒過的那一筆有什麼特別？", "沒關係，錯誤是最好的老師。對照一下預期輸出和你的輸出吧。", "別灰心，邊界情況最容易漏掉：空輸入、單一元素、重複值？"],
      run_error: ["程式報錯了，看看錯誤訊息，通常會告訴你在哪一行 🔍", "出現錯誤囉！先確認函式名稱和回傳格式有沒有被改到～"],
      solved: ["又解出一題！累計 {n} 題，{name}好開心！🐾", "完成！記得把這題的重點用自己的話整理一下，會記得更久。"],
      milestone: ["哇～你已經解出 {n} 題了！這是一個里程碑，給自己一點掌聲 👏", "{n} 題達成！{name}的尾巴都要搖斷了 🎊"],
      star: ["好，我幫你記著這題，之後一起回頭複習 ⭐", "標星完成！不太會的題目，就是進步空間最大的地方。"],
      unstar: ["拿掉星號了，這題你已經懂了對吧？很棒！"],
      record_start: ["錄影開始，放輕鬆，就像跟朋友講解一樣～", "我安靜陪著你，慢慢講就好 🎥"],
      record_stop: ["錄好了！回看的時候，聽聽哪裡講得不夠清楚，那就是要補強的地方。"],
      export_done: ["備份好了！記得把檔案放在安全的地方 💾"],
      import_done: ["進度還原成功！歡迎回來～"],
      poke: ["汪！被你戳到啦 🐾", "癢癢的～嘿嘿。", "我在這裡陪你，繼續加油！", "要摸摸頭嗎？給你摸一下～"],
      poke_many: ["好啦好啦，要不要休息一下、喝口水？💧", "你是不是有點緊張？深呼吸，我們慢慢來。"],
      idle: ["還在想嗎？不急，把想到的先寫下來也可以～", "卡住了嗎？點一下提示看看，沒關係的。", "我在這裡陪你。需要休息的話，起來走一走吧 🚶"],
      night: ["已經很晚了，記得休息，明天腦袋才轉得動 🌙"],
      tip: ["小提醒：先想三個邊界情況——空輸入、只有一個元素、全部重複。", "面試時把複雜度主動說出來，會讓人覺得你很專業喔。", "寫之前先用一個小例子手算一遍，bug 會少很多。", "累了就站起來伸個懶腰，三分鐘就好，我幫你看著 ⏰", "卡住的時候，試著把題目用自己的話複述一遍。", "喝口水吧，腦袋需要補充水分 💧"]
    },
    sassy: {
      home_new: ["哼，新來的？我是{name}。先說好，我不會直接給你答案，想偷看的話先過我這關。", "75 題等著你，慢慢來沒關係，反正我有的是時間（嘆）。"],
      home_back: ["喔，你回來了？{n} 題，不錯嘛，勉強算有在認真。", "又來刷題啦？目前 {n} 題，別只顧著看數字，要懂才算數。"],
      home_stars: ["提醒一下，你有 {s} 題標了星號。標了不複習，那跟沒標有什麼差別？", "星號清單有 {s} 題在積灰塵，它們在看著你。"],
      home_done: ["75 題全解完了？……好啦，我承認你很強。（尾巴不自覺搖起來）"],
      enter_Easy: ["Easy 題，這種不能錯吧？錯了我會假裝沒看到。", "送分題。但越簡單越要講得漂亮，面試官就看這個。"],
      enter_Medium: ["Medium，開始有點意思了。別急著寫，先想再動手。", "這題會讓人誤以為自己懂了。小心點。"],
      enter_Hard: ["Hard？你還真敢點。先說好，卡住不丟臉，丟臉的是不求助。", "這題我都想先躲到桌子底下。你加油。"],
      enter_solved: ["這題你解過了耶，是來複習還是來炫耀的？", "老題目再做一次，這次可別比上次慢喔。"],
      enter_starred: ["星號題啊，上次是不是被它打趴了？今天來報仇吧。", "標了星號的題，這次再搞不懂我可要嘮叨了。"],
      hint1: ["才第一層提示就來了？嗯，至少有節制。", "第一層而已，別太依賴我。"],
      hint2: ["第二層了喔，你確定不再想一下嗎？", "提示都給到邏輯了，剩下就是動手而已。"],
      hint3: ["第三層……好吧，我不說什麼，但我記下來了。", "用到第三層，這題不算你『獨立完成』，自己心裡有數。"],
      timer_start: ["計時開始。祝你好運，你應該會需要的。⏱️", "開始了喔，別一直盯著計時器，盯題目！"],
      timer_warn: ["剩 5 分鐘。現在還在想思路的話……要加速了。", "5 分鐘，先把能跑的東西寫出來，完美主義晚點再說。"],
      timer_last: ["1 分鐘。你的程式碼準備好了嗎？不要告訴我還在想變數名稱。"],
      timer_over: ["時間到。正式面試就是這樣，不會因為你還沒想完就多給時間。", "超時了。回頭想想剛剛時間花在哪，應該有答案吧。"],
      run_pass: ["全部通過。嗯，不錯，這次我就不挑剔了。", "{pass} / {total}，全過！……好吧，你贏了，我給你搖一次尾巴。", "通過了！去錄影室講講看，我倒想聽你講不講得清楚。"],
      run_fail: ["{pass} / {total}。測資比你更了解你的程式，這很正常。", "紅燈啦～不是我要說，這個 bug 我在隔壁房間都聞到了。", "沒過就沒過，看看哪筆測資挑戰了你的假設。"],
      run_error: ["報錯了。錯誤訊息就在那邊，讀一下好嗎？它是在幫你。", "程式爆炸了 💥 先看看是不是函式名稱或縮排出了問題。"],
      solved: ["又一題進帳，累計 {n} 題。繼續，不要得意。", "完成！但你真的『懂』了嗎？用自己的話講一遍再說。"],
      milestone: ["{n} 題了耶……好啦，我承認你有在努力。給你拍一下手 👏", "{n} 題達成。{name}勉強給你一個讚（不准告訴別人）。"],
      star: ["喔，這題打敗你了？記下來了，之後別想逃避。", "標星了。不是用來收藏好看的，是要拿來複習的喔。"],
      unstar: ["拿掉星號？那就是學會了，我等著驗收。"],
      record_start: ["要錄影啦？好，我安靜。不過你要是講得含糊，我會很想吠。", "開始錄影。把你『以為』懂的部分講清楚，漏洞就會自己跳出來。"],
      record_stop: ["錄完了，回看一遍。聽到自己說『呃』『然後』太多次的話，不要怪我沒提醒。"],
      export_done: ["備份好了。檔案別弄丟，不然我也沒辦法。"],
      import_done: ["進度回來了。好了，繼續刷題。"],
      poke: ["戳我幹嘛？你的題目寫完了嗎？", "再戳我就要收費了，一次一個提示。", "手這麼閒不如多跑一組測資。", "……幹嘛。（但尾巴在搖）"],
      poke_many: ["再戳我要咬你囉！（才怪，我只會搖尾巴）", "你是不是在逃避那題？我看穿你了。"],
      idle: ["你是睡著了還是在思考人生？我賭前者。", "再不動，計時器要替你著急了。", "發呆可以，但請把思路寫出來，不然跟沒想一樣。"],
      night: ["這個時間還在刷題？明天面試官看到你的黑眼圈，我可不負責。 🌙"],
      tip: ["提醒你：先想空陣列、單一元素、全部重複，這三個邊界情況害死過太多人。", "面試時別只埋頭寫，嘴巴也要動，不然面試官以為你當機。", "先用小例子手算再動手寫，我賭你會少錯一半。", "寫完別急著交，再檢查一次邊界。我說真的。", "複雜度要能脫口而出，說不出來就是還沒懂。", "去喝水。對，現在，腦袋缺水是會變笨的。"]
    }
  };

  /* 事件表：pri 優先度（2＝重要、可蓋掉目前的雲朵；0＝閒聊），mood 表情狀態 */
  var EVENTS = {
    home: { pri: 1, mood: "happy" }, enter: { pri: 1, mood: "idle" },
    hint: { pri: 1, mood: "think" }, timer_start: { pri: 1, mood: "idle" },
    timer_warn: { pri: 2, mood: "alert" }, timer_last: { pri: 2, mood: "alert" },
    timer_over: { pri: 2, mood: "sad" }, run_pass: { pri: 2, mood: "happy" },
    run_fail: { pri: 2, mood: "sad" }, run_error: { pri: 2, mood: "alert" },
    solved: { pri: 2, mood: "happy" }, milestone: { pri: 2, mood: "happy" },
    star: { pri: 1, mood: "happy" }, unstar: { pri: 1, mood: "happy" },
    record_start: { pri: 1, mood: "idle" }, record_stop: { pri: 1, mood: "happy" },
    export_done: { pri: 1, mood: "happy" }, import_done: { pri: 1, mood: "happy" },
    poke: { pri: 3, mood: "happy" }, poke_many: { pri: 3, mood: "think" },
    idle: { pri: 1, mood: "sleepy" }, night: { pri: 0, mood: "sleepy" }, tip: { pri: 0, mood: "think" }
  };

  /* ---------- 小狗 SVG（原創 Q 版博美） ---------- */
  var OR = "#F2A04A", OR2 = "#E58B2E", CR = "#FFF1DC", PK = "#FF9DB0", INK = "#2B2024";
  function svg() {
    return '<svg class="pet-svg" viewBox="0 0 200 200" aria-hidden="true" focusable="false">' +
      '<g class="jumper"><g class="bob">' +
        /* 尾巴 */
        '<g class="tail"><circle cx="170" cy="150" r="17" fill="' + OR + '"/><circle cx="181" cy="132" r="14" fill="' + OR + '"/><circle cx="176" cy="116" r="12" fill="' + CR + '"/><circle cx="164" cy="146" r="12" fill="' + OR2 + '" opacity=".5"/></g>' +
        /* 身體 */
        '<g class="body"><ellipse cx="100" cy="158" rx="46" ry="32" fill="' + OR + '"/><ellipse cx="100" cy="166" rx="28" ry="22" fill="' + CR + '"/>' +
        '<ellipse cx="76" cy="186" rx="15" ry="9" fill="' + CR + '"/><ellipse cx="124" cy="186" rx="15" ry="9" fill="' + CR + '"/>' +
        '<path d="M70 186v-4M76 187v-4M82 186v-4M118 186v-4M124 187v-4M130 186v-4" stroke="' + OR2 + '" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>' +
        /* 頭 */
        '<g class="head">' +
          /* 耳朵 */
          '<g class="ear-l"><path d="M60 62 L52 20 L92 46 Z" fill="' + OR + '" stroke="' + OR + '" stroke-width="8" stroke-linejoin="round"/><path d="M63 52 L59 33 L79 45 Z" fill="' + PK + '" stroke="' + PK + '" stroke-width="3" stroke-linejoin="round"/></g>' +
          '<g class="ear-r"><path d="M140 62 L148 20 L108 46 Z" fill="' + OR + '" stroke="' + OR + '" stroke-width="8" stroke-linejoin="round"/><path d="M137 52 L141 33 L121 45 Z" fill="' + PK + '" stroke="' + PK + '" stroke-width="3" stroke-linejoin="round"/></g>' +
          /* 蓬鬆毛髮 */
          '<g fill="' + OR + '"><circle cx="100" cy="94" r="58"/><circle cx="48" cy="108" r="22"/><circle cx="152" cy="108" r="22"/><circle cx="60" cy="130" r="20"/><circle cx="140" cy="130" r="20"/><circle cx="100" cy="138" r="22"/><circle cx="76" cy="46" r="17"/><circle cx="124" cy="46" r="17"/><circle cx="100" cy="40" r="19"/></g>' +
          '<g fill="' + OR2 + '" opacity=".35"><circle cx="40" cy="116" r="9"/><circle cx="160" cy="116" r="9"/><circle cx="100" cy="150" r="9"/></g>' +
          /* 項圈 */
          '<path d="M72 144 Q100 158 128 144" fill="none" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="153" r="5.5" fill="#FFC83D" stroke="#E0A200" stroke-width="1.2"/>' +
          /* 嘴套 */
          '<ellipse cx="100" cy="113" rx="25" ry="17" fill="' + CR + '"/>' +
          /* 腮紅 */
          '<ellipse cx="56" cy="111" rx="9" ry="5.5" fill="' + PK + '" opacity=".6"/><ellipse cx="144" cy="111" rx="9" ry="5.5" fill="' + PK + '" opacity=".6"/>' +
          /* 眼睛 */
          '<g class="eyes-open"><ellipse cx="74" cy="92" rx="9" ry="10.5" fill="' + INK + '"/><ellipse cx="126" cy="92" rx="9" ry="10.5" fill="' + INK + '"/>' +
            '<g class="pupil"><circle cx="77" cy="88" r="3.4" fill="#fff"/><circle cx="71" cy="97" r="1.7" fill="#fff"/><circle cx="129" cy="88" r="3.4" fill="#fff"/><circle cx="123" cy="97" r="1.7" fill="#fff"/></g></g>' +
          '<g class="eyes-happy" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"><path d="M64 96 Q74 80 84 96"/><path d="M116 96 Q126 80 136 96"/></g>' +
          '<g class="eyes-closed" fill="none" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"><path d="M65 93 Q74 101 83 93"/><path d="M117 93 Q126 101 135 93"/></g>' +
          '<g class="brows-sad" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"><path d="M64 76 L84 70"/><path d="M136 76 L116 70"/></g>' +
          /* 鼻子與嘴 */
          '<path d="M93 103 Q100 98 107 103 Q104 110 100 110 Q96 110 93 103 Z" fill="' + INK + '"/><ellipse cx="98" cy="102.5" rx="2" ry="1" fill="#fff" opacity=".7"/>' +
          '<g class="mouth-smile" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M100 110 v4"/><path d="M100 114 Q93 121 86 114"/><path d="M100 114 Q107 121 114 114"/></g>' +
          '<g class="mouth-open"><path d="M86 112 Q100 134 114 112 Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><ellipse cx="100" cy="124" rx="7" ry="5" fill="' + PK + '"/></g>' +
          '<g class="mouth-sad" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"><path d="M100 110 v3"/><path d="M90 121 Q100 113 110 121"/></g>' +
        '</g>' +
        /* 小裝飾 */
        '<g class="ex-sweat"><path d="M150 62 Q156 74 150 80 Q144 74 150 62 Z" fill="#8FD3FF" stroke="#4FA8E8" stroke-width="1.5"/></g>' +
        '<g class="ex-q"><text x="148" y="48" font-size="34" font-weight="800" fill="#7FB2FF" font-family="sans-serif">?</text></g>' +
        '<g class="ex-heart"><path d="M150 54 q-9 -9 -15 0 q-5 8 15 20 q20 -12 15 -20 q-6 -9 -15 0 z" fill="#FF6B8B" transform="translate(-5 -26) scale(.8)"/></g>' +
      '</g></g>' +
      '<g class="ex-zzz" fill="#9FB4FF" font-family="sans-serif" font-weight="800"><text x="138" y="52" font-size="20">z</text><text x="150" y="38" font-size="26">Z</text><text x="164" y="22" font-size="32">Z</text></g>' +
    '</svg>';
  }

  /* ---------- 狀態 ---------- */
  var root, bodyEl, cloudEl, cloudText, menuEl, restoreEl, gearEl;
  var mood = "idle", moodTimer = 0, hideTimer = 0, chatTimer = 0;
  var curPri = -1, lastBubbleEnd = 0, lastActivity = Date.now(), idleSaid = false;
  var mutedUntil = 0, pokes = [], lastLine = {}, ready = false;

  function fmt(str, ctx) {
    ctx = ctx || {};
    return str.replace(/\{(\w+)\}/g, function (m, k) {
      if (k === "name") return settings.name;
      return ctx[k] === undefined ? m : String(ctx[k]);
    });
  }

  function pick(key, ctx) {
    var set = (LINES[settings.personality] || LINES.warm)[key];
    if (!set || !set.length) return null;
    var cands = set.length > 1 ? set.filter(function (l) { return l !== lastLine[key]; }) : set;
    var line = cands[Math.floor(Math.random() * cands.length)];
    lastLine[key] = line;
    return fmt(line, ctx);
  }

  /* 表情 */
  function setMood(m, ms) {
    mood = m;
    if (bodyEl) bodyEl.className = "pet-body mood-" + m + (bodyEl.classList.contains("is-dragging") ? " is-dragging" : "");
    clearTimeout(moodTimer);
    if (m !== "idle" && ms !== 0) {
      moodTimer = setTimeout(function () { setMood(m === "sleepy" && idleSaid ? "sleepy" : "idle"); }, ms || 3200);
    }
  }

  /* 雲朵 */
  function position() {
    if (!bodyEl) return;
    var r = bodyEl.getBoundingClientRect();
    var flip = r.top < 170;
    var toRight = r.right < 280;
    cloudEl.classList.toggle("flip", flip);
    cloudEl.classList.toggle("to-right", toRight);
    menuEl.classList.toggle("flip", flip);
    menuEl.classList.toggle("to-right", toRight);
  }

  function showBubble(text, pri) {
    if (!ready || !settings.on) return;
    position();
    clearTimeout(hideTimer);
    cloudText.textContent = text;
    cloudEl.classList.toggle("is-sassy", settings.personality === "sassy");
    cloudEl.hidden = false;
    // 重新觸發進場動畫
    cloudEl.classList.remove("is-in");
    void cloudEl.offsetWidth;
    cloudEl.classList.add("is-in");
    curPri = pri;
    armHide(text);
  }

  function armHide(text) {
    clearTimeout(hideTimer);
    var ms = Math.min(9500, 3600 + (text || cloudText.textContent).length * 110);
    hideTimer = setTimeout(hideBubble, ms);
  }

  function hideBubble() {
    clearTimeout(hideTimer);
    if (!cloudEl || cloudEl.hidden) return;
    cloudEl.classList.remove("is-in");
    curPri = -1;
    lastBubbleEnd = Date.now();
    setTimeout(function () { if (curPri < 0) cloudEl.hidden = true; }, 240);
  }

  /* 要不要說話 */
  function canSpeak(pri) {
    if (!ready || !settings.on) return false;
    if (Date.now() < mutedUntil && pri < 3) return false;
    if (settings.freq === "quiet" && pri < 2) return false;
    // 重要事件（pri >= 2）可以蓋掉目前的雲朵；其他事件不能打斷同等或更高優先度的雲朵
    if (cloudEl && !cloudEl.hidden && curPri >= 0 && pri < 2 && pri < curPri) return false;
    if (pri < 2 && Date.now() - lastBubbleEnd < 9000 && (cloudEl.hidden)) return false;
    return true;
  }

  /* ---------- 對外：react ---------- */
  function resolve(ev, ctx) {
    ctx = ctx || {};
    var n = ctx.n !== undefined ? ctx.n : readCount("blind75_solved");
    var s = ctx.s !== undefined ? ctx.s : readCount("blind75_starred");
    var c = {}; for (var k in ctx) c[k] = ctx[k];
    c.n = n; c.s = s;
    var key = ev;
    if (ev === "home") {
      key = n >= 75 ? "home_done" : (n === 0 ? "home_new" : (s > 0 && Math.random() < 0.5 ? "home_stars" : "home_back"));
    } else if (ev === "enter") {
      key = ctx.starred ? "enter_starred" : (ctx.solved ? "enter_solved" : "enter_" + (ctx.diff || "Medium"));
    } else if (ev === "hint") {
      key = "hint" + Math.min(3, Math.max(1, ctx.level || 1));
    } else if (ev === "solved" || ev === "check") {
      key = MILESTONES.indexOf(n) >= 0 ? "milestone" : "solved";
      ev = key;
    }
    return { key: key, ctx: c, ev: ev };
  }

  function readCount(k) {
    try { return JSON.parse(localStorage.getItem(k) || "[]").length; } catch (e) { return 0; }
  }

  function react(ev, ctx) {
    if (!ready) { pending.push([ev, ctx]); return; }
    markActive(true);
    var r = resolve(ev, ctx);
    var spec = EVENTS[r.ev] || EVENTS[ev] || { pri: 1, mood: "happy" };
    if (settings.on) setMood(spec.mood, spec.mood === "sleepy" ? 0 : undefined);
    if (!canSpeak(spec.pri)) return;
    var line = pick(r.key, r.ctx);
    if (line) showBubble(line, spec.pri);
  }
  var pending = [];

  function say(text, o) {
    o = o || {};
    if (!ready || !settings.on) return;
    setMood(o.mood || "happy");
    showBubble(fmt(text, o.ctx), o.pri === undefined ? 3 : o.pri);
  }

  /* ---------- 互動 ---------- */
  function poke() {
    var now = Date.now();
    pokes = pokes.filter(function (t) { return now - t < 8000; });
    pokes.push(now);
    var many = pokes.length >= 5;
    if (many) pokes = [];
    setMood(many ? "think" : "happy");
    var line = pick(many ? "poke_many" : "poke");
    if (line) showBubble(line, 3);
  }

  function markActive(internal) {
    lastActivity = Date.now();
    if (idleSaid && !internal) {
      idleSaid = false;
      if (mood === "sleepy") setMood("idle");
    }
  }

  function scheduleChat() {
    clearTimeout(chatTimer);
    if (settings.freq === "quiet" || !settings.on) return;
    var range = settings.freq === "chatty" ? [50000, 95000] : [120000, 220000];
    chatTimer = setTimeout(function () {
      chatTick();
      scheduleChat();
    }, range[0] + Math.random() * (range[1] - range[0]));
  }

  function chatTick() {
    if (document.hidden || !settings.on || Date.now() < mutedUntil) return;
    if (cloudEl && !cloudEl.hidden) return;
    var idleFor = Date.now() - lastActivity;
    var h = new Date().getHours();
    if (idleFor > (settings.freq === "chatty" ? 90000 : 150000) && !idleSaid) {
      idleSaid = true;
      setMood("sleepy", 0);
      var l = pick("idle"); if (l) showBubble(l, 1);
      return;
    }
    if (idleSaid) return;
    var key = (h >= 23 || h < 5) && Math.random() < 0.5 ? "night" : "tip";
    var line = pick(key);
    if (line) { setMood("think"); showBubble(line, 0); }
  }

  /* ---------- 選單 ---------- */
  function buildMenu() {
    menuEl.innerHTML =
      '<h4>🐶 陪伴設定</h4>' +
      '<label>名字<input type="text" id="pet-name" maxlength="8" autocomplete="off"></label>' +
      '<label>個性<div class="pet-seg" id="pet-personality"><button type="button" data-v="warm">🌷 暖心</button><button type="button" data-v="sassy">😼 毒舌</button></div></label>' +
      '<label>話量<select id="pet-freq"><option value="chatty">多話</option><option value="normal">普通</option><option value="quiet">安靜（只在重要時刻說話）</option></select></label>' +
      '<div class="pet-menu-actions"><button type="button" id="pet-hi">打招呼</button><button type="button" id="pet-hide">讓我休息</button></div>';
    var nameIn = menuEl.querySelector("#pet-name");
    var seg = menuEl.querySelector("#pet-personality");
    var freq = menuEl.querySelector("#pet-freq");
    function sync() {
      nameIn.value = settings.name;
      freq.value = settings.freq;
      [].forEach.call(seg.children, function (b) { b.classList.toggle("is-on", b.dataset.v === settings.personality); });
    }
    sync();
    nameIn.addEventListener("change", function () {
      settings.name = (nameIn.value.trim() || "波波").slice(0, 8);
      nameIn.value = settings.name;
      save();
      say("好的，以後我就叫{name}囉！", { mood: "happy" });
    });
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      settings.personality = b.dataset.v; save(); sync();
      var l = pick("poke"); say(l || "嗨！", { mood: "happy" });
    });
    freq.addEventListener("change", function () {
      settings.freq = freq.value; save(); scheduleChat();
      say(settings.freq === "quiet" ? "好，我會安靜陪著你，只在重要時刻開口。" : (settings.freq === "chatty" ? "耶，我會多陪你聊聊！" : "了解，我會適量地出現～"), { mood: "happy" });
    });
    menuEl.querySelector("#pet-hi").addEventListener("click", function () { closeMenu(); poke(); });
    menuEl.querySelector("#pet-hide").addEventListener("click", function () { closeMenu(); setOn(false); });
  }
  function openMenu() { menuEl.hidden = false; root.classList.add("menu-open"); position(); }
  function closeMenu() { menuEl.hidden = true; root.classList.remove("menu-open"); }

  function setOn(on) {
    settings.on = on; save();
    bodyEl.hidden = !on; restoreEl.hidden = on;
    if (!on) { hideBubble(); closeMenu(); clearTimeout(chatTimer); }
    else { scheduleChat(); setMood("happy"); var l = pick("poke"); if (l) showBubble(l, 3); }
  }

  /* ---------- 拖曳 ---------- */
  function applyPos() {
    var p = settings.pos;
    if (p && typeof p.r === "number" && typeof p.b === "number") {
      var maxR = Math.max(0, window.innerWidth - 120), maxB = Math.max(0, window.innerHeight - 120);
      root.style.right = Math.min(Math.max(0, p.r), maxR) + "px";
      root.style.bottom = Math.min(Math.max(0, p.b), maxB) + "px";
    }
  }
  function enableDrag() {
    var sx = 0, sy = 0, sr = 0, sb = 0, moved = false, down = false;
    bodyEl.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".pet-gear")) return;
      down = true; moved = false;
      sx = e.clientX; sy = e.clientY;
      sr = parseFloat(root.style.right) || 18; sb = parseFloat(root.style.bottom) || 18;
      bodyEl.setPointerCapture && bodyEl.setPointerCapture(e.pointerId);
    });
    bodyEl.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      moved = true;
      bodyEl.classList.add("is-dragging");
      var r = Math.min(Math.max(0, sr - dx), window.innerWidth - 112);
      var b = Math.min(Math.max(0, sb - dy), window.innerHeight - 112);
      root.style.right = r + "px"; root.style.bottom = b + "px";
      position();
    });
    function end() {
      if (!down) return;
      down = false;
      bodyEl.classList.remove("is-dragging");
      if (moved) {
        settings.pos = { r: parseFloat(root.style.right) || 0, b: parseFloat(root.style.bottom) || 0 };
        save();
      } else {
        poke();
      }
    }
    bodyEl.addEventListener("pointerup", end);
    bodyEl.addEventListener("pointercancel", end);
    bodyEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); poke(); }
    });
  }

  /* ---------- 初始化 ---------- */
  function init() {
    if (ready || !document.body) return;
    root = document.createElement("div");
    root.className = "pet-root";
    root.innerHTML =
      '<div class="pet-cloud" hidden role="status" aria-live="polite"><span class="pet-cloud-text"></span><i class="pet-cloud-bump b1"></i><i class="pet-cloud-bump b2"></i><i class="pet-cloud-bump b3"></i><i class="pet-cloud-dot d1"></i><i class="pet-cloud-dot d2"></i></div>' +
      '<div class="pet-menu" hidden></div>' +
      '<div class="pet-body mood-idle" tabindex="0" role="button" aria-label="陪伴小狗，點一下打招呼">' + svg() +
        '<button type="button" class="pet-gear" aria-label="陪伴設定" title="設定">⚙</button></div>' +
      '<button type="button" class="pet-restore" hidden aria-label="叫出陪伴小狗" title="叫出小狗">🐶</button>';
    document.body.appendChild(root);
    cloudEl = root.querySelector(".pet-cloud");
    cloudText = root.querySelector(".pet-cloud-text");
    menuEl = root.querySelector(".pet-menu");
    bodyEl = root.querySelector(".pet-body");
    gearEl = root.querySelector(".pet-gear");
    restoreEl = root.querySelector(".pet-restore");
    buildMenu();
    applyPos();
    enableDrag();
    cloudEl.addEventListener("click", hideBubble);
    cloudEl.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
    cloudEl.addEventListener("mouseleave", function () { if (!cloudEl.hidden) armHide(); });
    gearEl.addEventListener("click", function (e) { e.stopPropagation(); menuEl.hidden ? openMenu() : closeMenu(); });
    restoreEl.addEventListener("click", function () { setOn(true); });
    document.addEventListener("pointerdown", function (e) { if (!menuEl.hidden && !root.contains(e.target)) closeMenu(); });
    ["mousemove", "keydown", "scroll", "touchstart"].forEach(function (t) {
      window.addEventListener(t, function () { markActive(false); }, { passive: true });
    });
    window.addEventListener("resize", function () { applyPos(); position(); });
    bodyEl.hidden = !settings.on;
    restoreEl.hidden = settings.on;
    ready = true;
    scheduleChat();
    var q = pending; pending = [];
    q.forEach(function (a) { react(a[0], a[1]); });
  }

  window.Pet = {
    react: react,
    say: say,
    mute: function (ms) { mutedUntil = Date.now() + (ms || 300000); },
    unmute: function () { mutedUntil = 0; },
    settings: function () { return JSON.parse(JSON.stringify(settings)); },
    _svg: svg,
    _lines: LINES
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
