(function () {
  const STORAGE_KEY = "jing-work-garden-notes-v2";
  const SCRATCHPAD_KEY = "jing-work-scratchpad-v1";
  const THEME_KEY = "jing-work-garden-theme-v2";
  const LEGACY_THEME_KEY = "jing-work-garden-theme";

  const STAGE_META = {
    evergreen: { glyph: "●", label: "常青", full: "● 常青笔记", cls: "glyph-evergreen" },
    budding: { glyph: "◐", label: "整理中", full: "◐ 整理中", cls: "glyph-budding" },
    seedling: { glyph: "○", label: "萌芽", full: "○ 萌芽想法", cls: "glyph-seedling" }
  };

  const SEED_NOTES = [
    {
      id: "welcome",
      title: "欢迎来到 Jing 的数字花园",
      stage: "evergreen",
      tags: ["索引", "Now", "数字花园"],
      updatedAt: "2026-12-28",
      summary: "jing-work.studio 的入口节点：这里不是静态简历，而是一座围绕概念持续生长与连接的个人数字花园。",
      formula: "Digital Garden = 原子笔记 × 双向链接 × 持续修剪",
      body: `欢迎来到 **jing-work.studio**。与按时间线排列、写完即沉底的传统博客不同，这里受 [[什么是数字花园]] 与 [[常青笔记与写作工作流]] 的启发，是一座围绕概念持续迭代、彼此链接的个人知识空间[^数字花园（Digital Garden）强调想法像植物一样经历萌芽、整理与常青阶段，允许未完成的思考公开生长。]。

> 专注探索，简洁构建——记录长期阅读笔记、独立思考、网页设计与日常工程实践。

## 如何使用这座花园
- **悬停预览（Gwern 风格）**：将鼠标停留在任意带底线的双链词条上，即可原地浮出可交互的摘要与摘录预览窗，无需打断阅读流。
- **图谱漫游（jzhao / Quartz 风格）**：在右侧「知识图谱」中拖拽或点击任意节点，也可以点击「展开 ⤢」打开全景概念星图自由漫游。
- **随时创作与检索**：点击顶部「＋ 撰写」记录新想法（支持 \`[[标题]]\` 自动建链与 \`[^边注]\`），或按 **Ctrl / ⌘ + K** 随时极速检索。
- **阅读写作工具与便签**：顶部可一键切换「关于与近况」、「工具箱」（字数统计 / 中英排版留白 / 符号板 / 专注计时）与「随手便签」。

## Now · 近期关注
- 持续打磨 [[本站排版设计笔记]]，融合经典刊本排版秩序与温暖纸墨阅读体验。
- 整理 [[深度阅读与卡片整理方法]]，将零散摘录沉淀为彼此呼应的常青节点。
- 维护 [[2026 近期探索清单]]，记录正在关注的新工具、书目与小实验。`
    },
    {
      id: "digital-garden-ethos",
      title: "什么是数字花园",
      stage: "evergreen",
      tags: ["数字花园", "超文本", "方法论"],
      updatedAt: "2026-12-27",
      summary: "从线性时间流转向根茎式超文本网络：为什么数字花园更贴近人类真实思考与长期积累的方式。",
      formula: "时间线流（Stream） → 根茎网络（Rhizome） · ○ 萌芽 → ◐ 整理中 → ● 常青",
      body: `传统博客把文章锁在发布日期里，像一份按时间倒序排列的报纸；而数字花园更像一座可以反复步入、不断移栽与修剪的庭院。

## 数字花园的三个特征
- **按概念拓扑，而非按日期归档**：回到 [[欢迎来到 Jing 的数字花园]] 或任意节点时，读到的都是经过持续修订的最新版思考，而不是某个旧日期的快照。
- **显式标注成熟度**：每篇笔记清晰标明当前状态——刚种下的 **○ 萌芽**、正在补充论据的 **◐ 整理中**，以及结构稳定的 **● 常青**。
- **双向链接构成脉络**：当 A 笔记引用 B 笔记时，B 笔记底部的反向链接也会自动浮现这段语境，让不同时期的思考彼此对话。

延伸阅读：[[常青笔记与写作工作流]]、[[本站排版设计笔记]]。`
    },
    {
      id: "evergreen-workflow",
      title: "常青笔记与写作工作流",
      stage: "evergreen",
      tags: ["方法论", "写作", "效率"],
      updatedAt: "2026-12-28",
      summary: "融合 Andy Matuschak 常青笔记法、Gwern 悬停引用与 Quartz 知识图谱的个人写作与思考方法沉淀。",
      formula: "灵感捕捉（便签） → 原子化拆解 → 双向链接入网 → 持续修订成熟",
      body: `记笔记的终点不应该是把文件夹塞满再也不打开的文档，而是构建一座像 [[欢迎来到 Jing 的数字花园]] 这样能够持续复用、相互激发的外部思维网络。

## 四条核心原则
- **原子化（Atomic）**：每篇笔记只围绕一个清晰的核心命题展开，标题本身就是一个可被引用的概念节点。
- **概念导向而非时间导向**：按主题与逻辑关系组织，而不是按「某月周记」堆叠，让知识可以跨时间不断累加。
- **密集双向链接**：写完新笔记时，主动思考「它和花园里哪 2–3 个已有想法呼应、补充或冲突？」，立刻用 \`[[概念]]\` 串联起来。
- **允许不完美公开成长**：先在「便签」或 [[深度阅读与卡片整理方法]] 中种下 ○ 萌芽节点，随着阅读和实践加深，再逐步打磨成 ◐ 整理中 与 ● 常青笔记。

关联：[[什么是数字花园]]、[[2026 近期探索清单]]。`
    },
    {
      id: "design-notes",
      title: "本站排版设计笔记",
      stage: "budding",
      tags: ["设计", "排版", "超文本"],
      updatedAt: "2026-12-28",
      summary: "记录 jing-work.studio 的界面设计取舍：如何融合 Gwern.net 的经典刊本精密感与 jzhao.xyz 的温暖纸墨质感。",
      formula: "Gwern.net（刊本秩序 · 语义缩放） × jzhao.xyz（暖纸墨色 · 根茎漫游）",
      body: `借鉴 Gwern.net 自我记录网站设计的传统，这篇笔记用来沉淀 jing-work.studio 本身的视觉与交互选择。

## 来自 Gwern.net 的刊本基因
- **克制的点线秩序**：顶部采用细点线单元格导航，减少现代网页中厚重的卡片阴影与圆角按钮噪点。
- **高密度可读排版**：清晰的元信息条、首字下沉、\`✦\` 四角星列表、双横线全卷目录表，以及可停驻交互的悬停预览窗，让长文阅读与横向查阅并行不悖。

## 来自 jzhao.xyz 的温暖超文本基因
- **统一纸面画布**：默认「暖纸」主题采用柔和棉纸底色搭配普鲁士墨蓝文字与朱砂红方角标签；夜间切换至深海蓝「墨夜」主题，亦可一键切换到纯黑白「铅印」模式。
- **可触摸的微细节**：欢迎页的像素抖动光影横幅、左侧微型状态看板与右侧可拖拽的力导向知识图谱，为理性的笔记网络保留手工温度。

返回入口：[[欢迎来到 Jing 的数字花园]] · 理念背景：[[什么是数字花园]]。`
    },
    {
      id: "reading-notes",
      title: "深度阅读与卡片整理方法",
      stage: "budding",
      tags: ["阅读", "笔记", "方法论"],
      updatedAt: "2026-12-27",
      summary: "从被动划线到主动消化：如何把长篇文章和书籍拆解为可检索、可连接的常青笔记。",
      formula: "初读标记 → 随手便签转述 → 提炼原子概念 → 连入已有图谱",
      body: `单纯的高亮与摘抄很容易制造「已经读懂」的错觉；只有用自己的语言重新组织并放进既有知识脉络中，阅读才会真正留下痕迹。

## 三步消化节奏
- **阅读中轻量化捕捉**：遇到有启发的问题或反直觉观点，先记在顶部「便签」里，不打断整段阅读心流。
- **读完后用自己的话转述**：脱离原文，用三五句话写清「作者解决了什么问题、核心论证是什么、我有什么保留意见」。
- **主动建立横向连接**：按 [[常青笔记与写作工作流]] 将新卡片链接到花园中的相关节点，让它成为网络的一部分而非孤岛。

查看近期书单与探索方向：[[2026 近期探索清单]]。`
    },
    {
      id: "now-2026",
      title: "2026 近期探索清单",
      stage: "seedling",
      tags: ["Now", "思考", "清单"],
      updatedAt: "2026-12-28",
      summary: "一篇持续生长中的萌芽笔记，记录当下正在推进的个人项目、设计实验与待深挖的主题。",
      formula: "少即是多 · 持续小步迭代",
      body: `这是一篇随时增删的 ○ 萌芽清单，用来对齐当下真正值得投入注意力的几件事。

## 正在进行
- 完善 jing-work.studio 的日常写作与发布节奏，记录更多关于 [[本站排版设计笔记]] 的细节迭代。
- 用 [[深度阅读与卡片整理方法]] 整理手头正在精读的几本书，把零散批注逐步迁移到花园中。

## 待探索的小主题
- 更优雅的纯文本 / Markdown 长期归档工作流。
- 如何让个人网站在信息密度与留白呼吸感之间取得最佳平衡。

回到 [[欢迎来到 Jing 的数字花园]] 或 [[常青笔记与写作工作流]]。`
    }
  ];

  const MONOGRAPH_SYMBOLS = [
    { ch: "✦", name: "星标" },
    { ch: "§", name: "章节" },
    { ch: "¶", name: "段落" },
    { ch: "—", name: "破折" },
    { ch: "·", name: "间隔" },
    { ch: "●", name: "常青" },
    { ch: "◐", name: "整理" },
    { ch: "○", name: "萌芽" },
    { ch: "→", name: "右矢" },
    { ch: "←", name: "左矢" },
    { ch: "↗", name: "外链" },
    { ch: "↴", name: "返链" },
    { ch: "「」", name: "直角引" },
    { ch: "『』", name: "双直角" },
    { ch: "×", name: "乘号" },
    { ch: "≈", name: "约等" }
  ];

  function loadNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(SEED_NOTES));
  }

  let notes = loadNotes();
  let activeNoteId = notes[0].id;
  let currentView = "read"; // "read" | "index" | "edit" | "toolkit" | "scratchpad"
  let stageFilter = "all";
  let tagFilter = null;
  let editingNoteId = null;
  let graphGlobalMode = false;
  let tocObserver = null;
  let cmdSelectedIdx = 0;

  function saveNotes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (e) {}
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findNoteByTitle(title) {
    const clean = String(title || "").trim().toLowerCase();
    return notes.find((n) => n.title.trim().toLowerCase() === clean);
  }

  function extractWikilinks(text) {
    const found = [];
    const regex = /\[\[([^\]]+)\]\]/g;
    let m;
    while ((m = regex.exec(text || "")) !== null) {
      found.push(m[1].trim());
    }
    return found;
  }

  function getOutlinks(note) {
    const seen = new Set();
    const out = [];
    extractWikilinks(note.body).forEach((title) => {
      const target = findNoteByTitle(title);
      if (target && target.id !== note.id && !seen.has(target.id)) {
        seen.add(target.id);
        out.push(target);
      }
    });
    return out;
  }

  function getBacklinks(targetNote) {
    const targetLower = targetNote.title.trim().toLowerCase();
    return notes.filter((n) => {
      if (n.id === targetNote.id) return false;
      return extractWikilinks(n.body).some((t) => t.toLowerCase() === targetLower);
    });
  }

  function getAllEdges() {
    const edges = [];
    const edgeSet = new Set();
    notes.forEach((n) => {
      extractWikilinks(n.body).forEach((t) => {
        const target = findNoteByTitle(t);
        if (target && target.id !== n.id) {
          const key = [n.id, target.id].sort().join("--");
          if (!edgeSet.has(key)) {
            edgeSet.add(key);
            edges.push({ a: n.id, b: target.id });
          }
        }
      });
    });
    return edges;
  }

  function getNoteDegree(noteId, edges) {
    let count = 0;
    edges.forEach((e) => {
      if (e.a === noteId || e.b === noteId) count++;
    });
    return count;
  }

  function estimateReadMinutes(note) {
    const text = `${note.title || ""} ${note.summary || ""} ${note.body || ""}`;
    const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const words = (text.replace(/[\u4e00-\u9fff]/g, " ").match(/[A-Za-z0-9_]+/g) || []).length;
    return Math.max(1, Math.round(cjk / 320 + words / 200));
  }

  function extractContextExcerpt(sourceNote, targetTitle) {
    const lines = String(sourceNote.body || "").split(/\r?\n/);
    const lowerTarget = targetTitle.trim().toLowerCase();
    for (const raw of lines) {
      const clean = raw.replace(/^[-*>\s#]+/, "").trim();
      if (!clean) continue;
      const links = extractWikilinks(clean);
      if (links.some((l) => l.toLowerCase() === lowerTarget)) {
        const plain = clean
          .replace(/\[\[([^\]]+)\]\]/g, (_, t) =>
            t.trim().toLowerCase() === lowerTarget ? `@@MARK_START@@${t}@@MARK_END@@` : t
          )
          .replace(/\*\*/g, "")
          .replace(/__/g, "")
          .replace(/`([^`]+)`/g, "$1")
          .replace(/\[\^[^\]]+\]/g, "");
        return escapeHtml(plain)
          .replace(/@@MARK_START@@/g, "<mark>")
          .replace(/@@MARK_END@@/g, "</mark>");
      }
    }
    return escapeHtml(sourceNote.summary || "");
  }

  // =========================================================================
  // Markdown + Inline Footnote + Wikilink Renderer
  // =========================================================================
  function renderInline(text, fnCounter) {
    let html = escapeHtml(text);
    // Bold **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic *...*
    html = html.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    // Inline code `...`
    html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    // Inline footnotes [^text]
    html = html.replace(/\[\^([^\]]+)\]/g, (_, noteText) => {
      fnCounter.count += 1;
      const idx = fnCounter.count;
      fnCounter.items.push({ idx, text: noteText });
      return `<button type="button" class="fn-trigger" data-fn-idx="${idx}" aria-expanded="false" title="点击展开边注">[${idx}]</button>`;
    });
    // Wikilinks [[...]]
    html = html.replace(/\[\[([^\]]+)\]\]/g, (_, rawTitle) => {
      const target = findNoteByTitle(rawTitle);
      if (target) {
        return `<a class="wikilink" data-link-id="${target.id}" href="#${target.id}">${escapeHtml(rawTitle)}</a>`;
      }
      return `<a class="wikilink broken" data-missing-title="${escapeHtml(rawTitle)}" href="#new" title="尚无此笔记，点击立即创建">${escapeHtml(rawTitle)}</a>`;
    });
    return html;
  }

  function renderMarkdownBody(bodyText) {
    const lines = String(bodyText || "").split(/\r?\n/);
    const toc = [];
    const fnCounter = { count: 0, items: [] };
    let html = "";
    let listType = null;
    let firstParaUsed = false;

    function closeList() {
      if (listType) {
        html += `</${listType}>`;
        listType = null;
      }
    }

    function flushFootnotes() {
      if (fnCounter.items.length > 0) {
        fnCounter.items.forEach((item) => {
          html += `<span class="fn-inline hidden" data-fn-body="${item.idx}"><strong class="mono">[${item.idx}]</strong> ${item.text}</span>`;
        });
        fnCounter.items = [];
      }
    }

    lines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        return;
      }
      if (line.startsWith("## ")) {
        closeList();
        const heading = line.slice(3).trim();
        const hid = "sec-" + toc.length;
        toc.push({ id: hid, text: heading });
        html += `<h2 id="${hid}"><span class="sec-sigil" aria-hidden="true">§</span>${renderInline(heading, fnCounter)}</h2>`;
        flushFootnotes();
      } else if (line.startsWith("### ")) {
        closeList();
        html += `<h3>${renderInline(line.slice(4).trim(), fnCounter)}</h3>`;
        flushFootnotes();
      } else if (line.startsWith("> ")) {
        closeList();
        html += `<blockquote>${renderInline(line.slice(2).trim(), fnCounter)}</blockquote>`;
        flushFootnotes();
      } else if (line.startsWith("- ")) {
        if (listType !== "ul") {
          closeList();
          html += "<ul>";
          listType = "ul";
        }
        html += `<li>${renderInline(line.slice(2).trim(), fnCounter)}</li>`;
      } else if (/^\d+\.\s+/.test(line)) {
        if (listType !== "ol") {
          closeList();
          html += "<ol>";
          listType = "ol";
        }
        html += `<li>${renderInline(line.replace(/^\d+\.\s+/, "").trim(), fnCounter)}</li>`;
      } else {
        closeList();
        const cls = !firstParaUsed ? ' class="dropcap-p"' : "";
        firstParaUsed = true;
        html += `<p${cls}>${renderInline(line, fnCounter)}</p>`;
        flushFootnotes();
      }
    });
    closeList();
    flushFootnotes();
    return { html, toc };
  }

  // =========================================================================
  // Bespoke Bayer-Dithered Dappled-Light Canvas (jzhao.xyz homage)
  // =========================================================================
  const BAYER_4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];

  function hexToRgb(hex) {
    const clean = hex.replace("#", "").trim();
    if (clean.length === 3) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16)
      ];
    }
    return [
      parseInt(clean.slice(0, 2), 16) || 22,
      parseInt(clean.slice(2, 4), 16) || 41,
      parseInt(clean.slice(4, 6), 16) || 78
    ];
  }

  let ditherState = { px: 0.38, py: 0.45, phase: 0 };

  function renderDitherBanner() {
    const canvas = document.getElementById("ditherBannerCanvas");
    if (!canvas) return;
    const cols = 176;
    const rows = 46;
    canvas.width = cols;
    canvas.height = rows;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(cols, rows);
    const data = img.data;

    const cs = getComputedStyle(document.documentElement);
    const cDark = hexToRgb(cs.getPropertyValue("--dither-dark").trim() || "#16294E");
    const cLight = hexToRgb(cs.getPropertyValue("--dither-light").trim() || "#F6F1E5");
    const cMid = hexToRgb(cs.getPropertyValue("--dither-mid").trim() || "#D89B3C");
    const cAcc = hexToRgb(cs.getPropertyValue("--dither-accent").trim() || "#C24124");

    const cx1 = ditherState.px;
    const cy1 = ditherState.py;
    const ph = ditherState.phase;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const nx = x / cols;
        const ny = y / rows;

        const dx = (nx - cx1) * 2.4;
        const dy = (ny - cy1) * 1.15;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        const canopy =
          0.44 * Math.sin(nx * 10.5 + Math.cos(ny * 6.2 + ph) * 1.4) +
          0.32 * Math.cos(ny * 8.4 - nx * 4.8 + ph * 0.6) +
          0.24 * Math.sin((nx * 18.0 + ny * 11.0) * 0.7);

        const ripple = Math.cos(dist * 10.5 - angle * 1.0 - ph * 1.6) * Math.exp(-dist * 1.15);
        const trunk = Math.exp(-Math.pow((nx - 0.34 + ny * 0.045) / 0.015, 2));

        let lum = 0.48 + canopy * 0.34 + ripple * 0.24 - trunk * 0.72;
        lum += Math.max(0, 0.32 - Math.hypot((nx - 0.22) * 1.4, ny - 0.35)) * 0.75;
        lum = Math.max(0, Math.min(1, lum));

        const bayer = (BAYER_4[y & 3][x & 3] + 0.5) / 16;
        let rgb;
        if (lum < bayer * 0.66) {
          rgb = cDark;
        } else if (lum > 0.76 && lum - 0.2 > bayer * 0.65) {
          rgb = cMid;
        } else if (ripple > 0.42 && bayer > 0.68) {
          rgb = cAcc;
        } else {
          rgb = cLight;
        }

        const idx = (y * cols + x) * 4;
        data[idx] = rgb[0];
        data[idx + 1] = rgb[1];
        data[idx + 2] = rgb[2];
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function bindDitherBannerInteraction() {
    const canvas = document.getElementById("ditherBannerCanvas");
    if (!canvas) return;
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      ditherState.px = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
      ditherState.py = Math.max(0.1, Math.min(0.9, (e.clientY - rect.top) / rect.height));
      ditherState.phase += 0.08;
      renderDitherBanner();
    });
  }

  // =========================================================================
  // View Switching & Masthead Active Sync
  // =========================================================================
  function closeMobileSidebar() {
    document.getElementById("leftSidebar")?.classList.remove("mobile-open");
    document.getElementById("mobileBackdrop")?.classList.add("hidden");
    document.getElementById("btnMobileNav")?.setAttribute("aria-expanded", "false");
  }

  function showView(mode) {
    currentView = mode;
    document.getElementById("noteReaderView")?.classList.toggle("hidden", mode !== "read");
    document.getElementById("indexView")?.classList.toggle("hidden", mode !== "index");
    document.getElementById("noteEditorView")?.classList.toggle("hidden", mode !== "edit");
    document.getElementById("toolkitView")?.classList.toggle("hidden", mode !== "toolkit");
    document.getElementById("scratchpadView")?.classList.toggle("hidden", mode !== "scratchpad");

    document.querySelectorAll(".gwern-nav-cell[data-nav-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.navView === mode);
    });
    document.getElementById("btnNewNote")?.classList.toggle("active", mode === "edit");

    if (mode === "index") {
      renderCatalogTable();
    }
    if (mode !== "read") {
      syncMarginForSubview(mode);
      renderExplorer();
    }
    closeMobileSidebar();
    hidePopoverImmediate();
  }

  function syncMarginForSubview(mode) {
    const tocList = document.getElementById("tocList");
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }

    if (tocList) {
      if (mode === "index") {
        const headings = Array.from(document.querySelectorAll("#indexView .section-heading"));
        headings.forEach((h, i) => {
          if (!h.id) h.id = `idx-sec-${i}`;
        });
        tocList.innerHTML = headings
          .map(
            (h, i) =>
              `<li><a href="#${h.id}" class="${i === 0 ? "active-sec" : ""}">${escapeHtml(h.textContent.replace(/^§\s*/, ""))}</a></li>`
          )
          .join("");
      } else if (mode === "toolkit") {
        const headings = Array.from(document.querySelectorAll("#toolkitView .instrument-title"));
        headings.forEach((h, i) => {
          if (!h.id) h.id = `tk-sec-${i}`;
        });
        tocList.innerHTML = headings
          .map(
            (h, i) =>
              `<li><a href="#${h.id}" class="${i === 0 ? "active-sec" : ""}">${escapeHtml(h.textContent)}</a></li>`
          )
          .join("");
      } else if (mode === "scratchpad") {
        tocList.innerHTML = `<li class="toc-empty">草稿实时保存至本地，可随时转为萌芽笔记</li>`;
      } else {
        tocList.innerHTML = `<li class="toc-empty">编辑模式 · 使用 ## 生成目录</li>`;
      }
    }

    const edges = getAllEdges();
    const hubs = [...notes]
      .sort((a, b) => getNoteDegree(b.id, edges) - getNoteDegree(a.id, edges))
      .slice(0, 4);
    const recent = [...notes]
      .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
      .slice(0, 4);
    renderMarginConnections(hubs, recent, "核心枢纽 · HUB NOTES", "近期更新 · RECENT");
  }

  // =========================================================================
  // Left Margin: Telemetry Board, Explorer, Tag Cloud
  // =========================================================================
  function renderTelemetry() {
    const edges = getAllEdges();
    const evergreens = notes.filter((n) => n.stage === "evergreen").length;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };
    set("statNotes", notes.length);
    set("statLinks", edges.length);
    set("statEvergreen", evergreens);
    set("countAll", notes.length);

    const latest = notes.map((n) => n.updatedAt || "").sort().pop() || "2026-12-28";
    set("boardClock", latest.replace(/-/g, "."));
  }

  function renderTagCloud() {
    const el = document.getElementById("tagCloud");
    if (!el) return;
    const counts = new Map();
    notes.forEach((n) => {
      (n.tags || []).forEach((t) => {
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    el.innerHTML = sorted
      .map(
        ([tag, count]) =>
          `<button type="button" class="tag-stamp ${tagFilter === tag ? "active" : ""}" data-filter-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}${count > 1 ? ` ·${count}` : ""}</button>`
      )
      .join("");

    el.querySelectorAll("[data-filter-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const clicked = btn.dataset.filterTag;
        tagFilter = tagFilter === clicked ? null : clicked;
        renderExplorer();
        renderTagCloud();
      });
    });
  }

  function renderExplorer() {
    renderTelemetry();
    const tagBar = document.getElementById("activeTagBar");
    const tagName = document.getElementById("activeTagName");
    if (tagBar && tagName) {
      tagBar.classList.toggle("hidden", !tagFilter);
      tagName.textContent = tagFilter ? `#${tagFilter}` : "";
    }

    const container = document.getElementById("noteExplorer");
    if (!container) return;

    const edges = getAllEdges();
    const list = notes.filter((n) => {
      const matchStage = stageFilter === "all" || n.stage === stageFilter;
      const matchTag = !tagFilter || (n.tags || []).includes(tagFilter);
      return matchStage && matchTag;
    });

    if (!list.length) {
      container.innerHTML = `<div style="font-size:12.5px; color:var(--ink-muted); padding:6px 4px; font-style:italic;">当前筛选下暂无笔记</div>`;
      return;
    }

    container.innerHTML = list
      .map((n) => {
        const meta = STAGE_META[n.stage] || STAGE_META.seedling;
        const deg = getNoteDegree(n.id, edges);
        const isActive = currentView === "read" && n.id === activeNoteId;
        return `
        <button type="button" class="explorer-item ${isActive ? "active" : ""}" data-open-id="${n.id}" data-preview-id="${n.id}">
          <span class="explorer-item-left">
            <span class="explorer-glyph ${meta.cls}" title="${meta.label}">${meta.glyph}</span>
            <span class="explorer-item-title">${escapeHtml(n.title)}</span>
          </span>
          <span class="explorer-deg mono" title="关联链接数">${deg}</span>
        </button>`;
      })
      .join("");

    container.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openNote(btn.dataset.openId));
    });
  }

  // =========================================================================
  // Catalog Table (Index View)
  // =========================================================================
  function renderCatalogTable() {
    const tbody = document.getElementById("catalogTableBody");
    if (!tbody) return;
    const edges = getAllEdges();
    tbody.innerHTML = notes
      .map((n) => {
        const meta = STAGE_META[n.stage] || STAGE_META.seedling;
        const deg = getNoteDegree(n.id, edges);
        return `
        <tr>
          <td class="mono" style="white-space:nowrap;"><span class="${meta.cls}">${meta.glyph}</span> ${meta.label}</td>
          <td><button type="button" class="catalog-title-btn" data-open-id="${n.id}" data-preview-id="${n.id}">${escapeHtml(n.title)}</button></td>
          <td>${(n.tags || []).slice(0, 3).map((t) => `<span class="tag-stamp" style="margin-right:4px;" data-jump-tag="${escapeHtml(t)}">#${escapeHtml(t)}</span>`).join("")}</td>
          <td class="num-col mono">${deg}</td>
          <td class="num-col mono">${escapeHtml(n.updatedAt || "—")}</td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openNote(btn.dataset.openId));
      bindPreviewTrigger(btn, btn.dataset.openId);
    });
    tbody.querySelectorAll("[data-jump-tag]").forEach((tagBtn) => {
      tagBtn.addEventListener("click", () => {
        tagFilter = tagBtn.dataset.jumpTag;
        renderExplorer();
        renderTagCloud();
        showToast(`已在左侧筛选标签 #${tagFilter}`);
      });
    });
  }

  // =========================================================================
  // Center Note Reader (Gwern Monograph Header + jzhao Dithered Welcome)
  // =========================================================================
  function renderActiveNote() {
    const note = notes.find((n) => n.id === activeNoteId) || notes[0];
    if (!note) return;
    activeNoteId = note.id;

    const stage = STAGE_META[note.stage] || STAGE_META.seedling;
    const { html: bodyHtml, toc } = renderMarkdownBody(note.body);
    const backlinks = getBacklinks(note);
    const outlinks = getOutlinks(note);
    const readMin = estimateReadMinutes(note);

    const welcomeBannerHtml =
      note.id === "welcome"
        ? `
        <div class="dither-hero-wrap">
          <div class="dither-hero-frame">
            <canvas id="ditherBannerCanvas" aria-label="交互式像素抖动光影横幅"></canvas>
          </div>
          <div class="dither-hero-caption">
            <span class="welcome-script">Welcome to Jing’s digital garden —</span>
            <span class="dither-note mono">FIG. 0 · BAYER DITHERED DAPPLED LIGHT (MOVE CURSOR)</span>
          </div>
        </div>`
        : "";

    const reader = document.getElementById("noteReaderView");
    if (reader) {
      reader.innerHTML = `
        ${welcomeBannerHtml}

        <div class="article-crumb-row mono">
          <span>jing-work.studio / <span class="${stage.cls}">${stage.glyph}</span> ${stage.label}</span>
          <div class="article-ops">
            <button type="button" class="text-link-btn" id="btnEditCurrent">✎ 编辑本页</button>
            ${notes.length > 1 ? `<span class="sep">·</span><button type="button" class="text-link-btn" id="btnDeleteCurrent">删除</button>` : ""}
          </div>
        </div>

        <h1 class="article-title">${escapeHtml(note.title)}</h1>

        <div class="gwern-meta-block">
          <div class="meta-tag-row">
            ${(note.tags || [])
              .map(
                (t) =>
                  `<button type="button" class="tag-stamp" data-article-tag="${escapeHtml(t)}">#${escapeHtml(t)}</button>`
              )
              .join("")}
          </div>

          <div class="gwern-meta-strip mono">
            <span class="meta-item">更新 ${escapeHtml(note.updatedAt || "今天")}</span>
            <span class="sep">·</span>
            <span class="meta-item">阶段：<span class="${stage.cls}">${stage.glyph}</span> ${stage.label}</span>
            <span class="sep">·</span>
            <span class="meta-item">约 ${readMin} 分钟阅读</span>
            <span class="sep">·</span>
            <a class="meta-item-link" href="#backlinksSection">返链 ${backlinks.length} ↴</a>
            <span class="sep">·</span>
            <span class="meta-item">出链 ${outlinks.length}</span>
          </div>

          ${note.summary ? `<p class="article-abstract">${escapeHtml(note.summary)}</p>` : ""}
        </div>

        ${
          note.formula
            ? `<div class="formula-display">
                 <span class="formula-expr mono">${escapeHtml(note.formula)}</span>
                 <span class="formula-tag mono">(Note)</span>
               </div>`
            : ""
        }

        <div class="article-body">${bodyHtml}</div>

        <div class="editorial-divider" aria-hidden="true"><span>✦</span></div>

        <section class="article-backlinks" id="backlinksSection">
          <div class="section-kicker">引用了本笔记的反向链接 · BACKLINKS (${backlinks.length})</div>
          ${
            backlinks.length
              ? `<div class="backlink-list">
                  ${backlinks
                    .map((b) => {
                      const bm = STAGE_META[b.stage] || STAGE_META.seedling;
                      const excerpt = extractContextExcerpt(b, note.title);
                      return `
                      <button type="button" class="backlink-entry" data-open-id="${b.id}">
                        <div class="backlink-entry-head">
                          <span class="backlink-entry-title"><span class="${bm.cls}" style="font-size:11px; margin-right:6px;">${bm.glyph}</span>${escapeHtml(b.title)}</span>
                          <span class="backlink-entry-date mono">${escapeHtml(b.updatedAt || "")}</span>
                        </div>
                        <div class="backlink-entry-excerpt">${excerpt}</div>
                      </button>`;
                    })
                    .join("")}
                </div>`
              : `<p style="font-size:13.5px; color:var(--ink-muted); font-style:italic; margin:8px 0 0;">暂无其他笔记反向引用本页。在其他笔记中写入 <code class="inline-code">[[${escapeHtml(note.title)}]]</code> 即可自动入网。</p>`
          }
        </section>
      `;

      if (note.id === "welcome") {
        renderDitherBanner();
        bindDitherBannerInteraction();
      }

      document.getElementById("btnEditCurrent")?.addEventListener("click", () => startEditNote(note));
      document.getElementById("btnDeleteCurrent")?.addEventListener("click", () => {
        if (!confirm(`确定删除笔记「${note.title}」吗？`)) return;
        notes = notes.filter((x) => x.id !== note.id);
        saveNotes();
        openNote(notes[0].id);
        showToast("已删除该笔记");
      });

      reader.querySelectorAll("[data-article-tag]").forEach((btn) => {
        btn.addEventListener("click", () => {
          tagFilter = btn.dataset.articleTag;
          renderExplorer();
          renderTagCloud();
          showToast(`已筛选标签 #${tagFilter}`);
        });
      });

      reader.querySelectorAll("[data-open-id]").forEach((el) => {
        el.addEventListener("click", () => openNote(el.dataset.openId));
      });

      reader.querySelectorAll(".fn-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = btn.dataset.fnIdx;
          const body = reader.querySelector(`[data-fn-body="${idx}"]`);
          if (!body) return;
          const willOpen = body.classList.contains("hidden");
          body.classList.toggle("hidden", !willOpen);
          btn.setAttribute("aria-expanded", String(willOpen));
        });
      });

      bindWikilinks(reader);
    }

    renderTocAndScrollSpy(toc);
    renderMarginConnections(backlinks, outlinks);
    renderExplorer();
    renderTagCloud();
    sidebarGraph?.syncData();
  }

  function renderTocAndScrollSpy(toc) {
    const tocList = document.getElementById("tocList");
    if (!tocList) return;
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }

    if (!toc.length) {
      tocList.innerHTML = `<li class="toc-empty">本页无二级小节</li>`;
      return;
    }

    tocList.innerHTML = toc
      .map((h, i) => `<li><a href="#${h.id}" data-toc-id="${h.id}" class="${i === 0 ? "active-sec" : ""}">${escapeHtml(h.text)}</a></li>`)
      .join("");

    const headings = toc.map((h) => document.getElementById(h.id)).filter(Boolean);
    if ("IntersectionObserver" in window && headings.length) {
      tocObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting);
          if (!visible.length) return;
          const activeId = visible[0].target.id;
          tocList.querySelectorAll("a").forEach((a) => {
            a.classList.toggle("active-sec", a.dataset.tocId === activeId);
          });
        },
        { rootMargin: "-72px 0px -62% 0px", threshold: 0.1 }
      );
      headings.forEach((el) => tocObserver.observe(el));
    }
  }

  function renderMarginConnections(backlinks, outlinks, inTitle = "反向链接 · INCOMING", outTitle = "延伸概念 · OUTGOING") {
    const subheads = document.querySelectorAll(".sidebar-right .conn-subhead");
    if (subheads[0]) subheads[0].textContent = inTitle;
    if (subheads[1]) subheads[1].textContent = outTitle;

    const renderList = (elId, items, arrow) => {
      const box = document.getElementById(elId);
      if (!box) return;
      if (!items.length) {
        box.innerHTML = `<div class="conn-empty">暂无记录</div>`;
        return;
      }
      box.innerHTML = items
        .map(
          (item) =>
            `<button type="button" class="conn-link-btn" data-open-id="${item.id}"><span class="conn-arrow">${arrow}</span><span>${escapeHtml(item.title)}</span></button>`
        )
        .join("");
      box.querySelectorAll("[data-open-id]").forEach((btn) => {
        const id = btn.dataset.openId;
        btn.addEventListener("click", () => openNote(id));
        bindPreviewTrigger(btn, id);
      });
    };

    renderList("rightBacklinks", backlinks, "←");
    renderList("rightOutlinks", outlinks, "→");
  }

  function openNote(id, updateHash = true) {
    const exists = notes.find((n) => n.id === id);
    if (!exists) return;
    activeNoteId = id;
    if (updateHash && location.hash !== `#${id}`) {
      history.replaceState(null, "", `#${id}`);
    }
    showView("read");
    renderActiveNote();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // Interactive Gwern-Style Hover Popover (Hoverable & Nested-Link Ready)
  // =========================================================================
  const popoverEl = document.getElementById("linkPopover");
  let popoverHideTimer = null;

  function cancelPopoverHide() {
    clearTimeout(popoverHideTimer);
  }

  function schedulePopoverHide() {
    clearTimeout(popoverHideTimer);
    popoverHideTimer = setTimeout(() => {
      popoverEl?.classList.add("hidden");
    }, 150);
  }

  function hidePopoverImmediate() {
    clearTimeout(popoverHideTimer);
    popoverEl?.classList.add("hidden");
  }

  function showPopoverForNote(note, anchorRect) {
    if (!popoverEl || !note) return;
    cancelPopoverHide();
    const stage = STAGE_META[note.stage] || STAGE_META.seedling;
    const rawExcerpt = String(note.body || "")
      .split(/\r?\n/)
      .find((l) => l.trim() && !l.trim().startsWith("##") && !l.trim().startsWith(">")) || "";
    const excerptHtml = renderInline(rawExcerpt.slice(0, 128) + (rawExcerpt.length > 128 ? "…" : ""), { count: 0, items: [] });

    popoverEl.innerHTML = `
      <div class="popover-titlebar mono">
        <span><span class="${stage.cls}">${stage.glyph}</span> ${stage.label} · ${escapeHtml(note.updatedAt || "")}</span>
        <button type="button" class="popover-open-btn" data-pop-open="${note.id}">打开 ↗</button>
      </div>
      <div class="popover-inner">
        <div class="popover-title">${escapeHtml(note.title)}</div>
        <p class="popover-summary">${escapeHtml(note.summary || "")}</p>
        ${note.formula ? `<div class="popover-formula mono">${escapeHtml(note.formula)}</div>` : ""}
        ${excerptHtml ? `<div class="popover-excerpt">${excerptHtml}</div>` : ""}
      </div>
    `;
    popoverEl.classList.remove("hidden");

    popoverEl.querySelector("[data-pop-open]")?.addEventListener("click", () => {
      hidePopoverImmediate();
      openNote(note.id);
    });
    popoverEl.querySelectorAll(".wikilink[data-link-id]").forEach((nested) => {
      nested.addEventListener("click", (e) => {
        e.preventDefault();
        hidePopoverImmediate();
        openNote(nested.dataset.linkId);
      });
    });

    const popW = Math.min(376, window.innerWidth - 24);
    const popH = popoverEl.offsetHeight || 190;
    let left = anchorRect.left;
    let top = anchorRect.bottom + 8;

    if (left + popW > window.innerWidth - 14) {
      left = Math.max(12, window.innerWidth - popW - 14);
    }
    if (top + popH > window.innerHeight - 14) {
      top = Math.max(12, anchorRect.top - popH - 8);
    }
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;
  }

  popoverEl?.addEventListener("mouseenter", cancelPopoverHide);
  popoverEl?.addEventListener("mouseleave", schedulePopoverHide);

  function bindPreviewTrigger(el, targetId) {
    el.addEventListener("mouseenter", () => {
      const target = notes.find((n) => n.id === targetId);
      if (target) showPopoverForNote(target, el.getBoundingClientRect());
    });
    el.addEventListener("mouseleave", schedulePopoverHide);
  }

  function bindWikilinks(container) {
    container.querySelectorAll(".wikilink").forEach((link) => {
      const targetId = link.dataset.linkId;
      const missingTitle = link.dataset.missingTitle;

      if (targetId) {
        bindPreviewTrigger(link, targetId);
        link.addEventListener("click", (e) => {
          e.preventDefault();
          hidePopoverImmediate();
          openNote(targetId);
        });
      } else if (missingTitle) {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          startNewNote(missingTitle);
        });
      }
    });
  }

  // =========================================================================
  // Force-Directed Interactive Knowledge Graph Controller
  // =========================================================================
  class ForceGraphController {
    constructor(canvas, { forceGlobal = false, onNavigate = null } = {}) {
      this.canvas = canvas;
      this.forceGlobal = forceGlobal;
      this.onNavigate = onNavigate;
      this.nodes = [];
      this.edges = [];
      this.hoveredId = null;
      this.dragNode = null;
      this.dragMoved = false;
      this.dragStart = { x: 0, y: 0 };
      this.w = 240;
      this.h = 220;
      this.bindEvents();
    }

    syncData() {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;
      this.w = Math.floor(rect.width);
      this.h = Math.floor(rect.height);

      const allEdges = getAllEdges();
      const useGlobal = this.forceGlobal || graphGlobalMode;
      let visibleIds;
      if (useGlobal) {
        visibleIds = new Set(notes.map((n) => n.id));
      } else {
        visibleIds = new Set([activeNoteId]);
        allEdges.forEach((e) => {
          if (e.a === activeNoteId) visibleIds.add(e.b);
          if (e.b === activeNoteId) visibleIds.add(e.a);
        });
      }

      const visibleNotes = notes.filter((n) => visibleIds.has(n.id));
      this.edges = allEdges.filter((e) => visibleIds.has(e.a) && visibleIds.has(e.b));

      const cx = this.w / 2;
      const cy = this.h / 2;
      const spreadX = this.forceGlobal ? this.w * 0.34 : this.w * 0.33;
      const spreadY = this.forceGlobal ? this.h * 0.35 : this.h * 0.33;

      this.nodes = visibleNotes.map((n, i) => {
        const angle = (i / Math.max(1, visibleNotes.length)) * Math.PI * 2 - Math.PI / 2;
        const isCenter = !useGlobal && n.id === activeNoteId;
        const deg = getNoteDegree(n.id, this.edges);
        return {
          id: n.id,
          title: n.title,
          stage: n.stage,
          x: isCenter ? cx : cx + Math.cos(angle) * spreadX,
          y: isCenter ? cy : cy + Math.sin(angle) * spreadY,
          vx: 0,
          vy: 0,
          r: (n.id === activeNoteId ? (this.forceGlobal ? 8.5 : 6.2) : (this.forceGlobal ? 5.5 : 4.2)) + Math.min(3, deg * 0.45)
        };
      });

      this.simulate(150);
      this.draw();
    }

    simulate(steps) {
      const nodeMap = new Map(this.nodes.map((n) => [n.id, n]));
      const cx = this.w / 2;
      const cy = this.h / 2;
      const minDim = Math.min(this.w, this.h);
      const repulse = this.forceGlobal ? 36000 : 2200;
      const idealLen = this.forceGlobal ? Math.max(175, minDim * 0.39) : Math.max(78, minDim * 0.36);
      const padX = this.forceGlobal ? 116 : 42;
      const padY = this.forceGlobal ? 56 : 30;

      for (let s = 0; s < steps; s++) {
        for (let i = 0; i < this.nodes.length; i++) {
          const a = this.nodes[i];
          for (let j = i + 1; j < this.nodes.length; j++) {
            const b = this.nodes[j];
            const dx = b.x - a.x || 0.01;
            const dy = b.y - a.y || 0.01;
            const distSq = Math.max(this.forceGlobal ? 450 : 120, dx * dx + dy * dy);
            const dist = Math.sqrt(distSq);
            const force = repulse / distSq;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            if (a !== this.dragNode) {
              a.vx -= fx;
              a.vy -= fy;
            }
            if (b !== this.dragNode) {
              b.vx += fx;
              b.vy += fy;
            }
          }
        }

        this.edges.forEach((e) => {
          const a = nodeMap.get(e.a);
          const b = nodeMap.get(e.b);
          if (!a || !b) return;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.max(1, Math.hypot(dx, dy));
          const diff = (dist - idealLen) * (this.forceGlobal ? 0.022 : 0.03);
          const fx = (dx / dist) * diff;
          const fy = (dy / dist) * diff;
          if (a !== this.dragNode) {
            a.vx += fx;
            a.vy += fy;
          }
          if (b !== this.dragNode) {
            b.vx -= fx;
            b.vy -= fy;
          }
        });

        this.nodes.forEach((n) => {
          if (n === this.dragNode) return;
          const pull = !this.forceGlobal && !graphGlobalMode && n.id === activeNoteId
            ? 0.09
            : this.forceGlobal
              ? 0.007
              : 0.014;
          n.vx += (cx - n.x) * pull;
          n.vy += (cy - n.y) * pull;
          n.vx *= 0.78;
          n.vy *= 0.78;
          n.x = Math.max(padX, Math.min(this.w - padX, n.x + n.vx));
          n.y = Math.max(padY, Math.min(this.h - padY, n.y + n.vy));
        });
      }
    }

    draw() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = this.w * dpr;
      this.canvas.height = this.h * dpr;
      const ctx = this.canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cs = getComputedStyle(document.documentElement);
      const accent = cs.getPropertyValue("--accent").trim();
      const inkStrong = cs.getPropertyValue("--ink-strong").trim();
      const inkMuted = cs.getPropertyValue("--ink-muted").trim();
      const bgPop = cs.getPropertyValue("--bg-popover").trim();
      const graphBg = cs.getPropertyValue("--graph-bg").trim();
      const edgeCol = cs.getPropertyValue("--graph-edge").trim();
      const stEv = cs.getPropertyValue("--stage-evergreen").trim();
      const stBu = cs.getPropertyValue("--stage-budding").trim();
      const stSe = cs.getPropertyValue("--stage-seedling").trim();

      const nodeMap = new Map(this.nodes.map((n) => [n.id, n]));
      const connectedToHover = new Set();
      if (this.hoveredId) {
        connectedToHover.add(this.hoveredId);
        this.edges.forEach((e) => {
          if (e.a === this.hoveredId) connectedToHover.add(e.b);
          if (e.b === this.hoveredId) connectedToHover.add(e.a);
        });
      }

      this.edges.forEach((e) => {
        const a = nodeMap.get(e.a);
        const b = nodeMap.get(e.b);
        if (!a || !b) return;
        const isHi = this.hoveredId && (e.a === this.hoveredId || e.b === this.hoveredId);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        if (this.hoveredId && !isHi) ctx.globalAlpha = 0.22;
        ctx.strokeStyle = isHi ? accent : edgeCol;
        ctx.lineWidth = isHi ? 1.6 : 1;
        ctx.stroke();
        ctx.restore();
      });

      this.nodes.forEach((n) => {
        const isActive = n.id === activeNoteId;
        const isHover = n.id === this.hoveredId;
        const isDim = this.hoveredId && !connectedToHover.has(n.id);

        ctx.save();
        if (isDim) ctx.globalAlpha = 0.24;

        let fill = stSe;
        if (isActive || isHover) fill = accent;
        else if (n.stage === "evergreen") fill = stEv;
        else if (n.stage === "budding") fill = stBu;

        if (isActive) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 4, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, isHover ? n.r + 1.8 : n.r, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.restore();
      });

      const placedBoxes = [];
      const cy = this.h / 2;
      const ordered = [...this.nodes].sort((a, b) => (b.id === activeNoteId ? 1 : 0) - (a.id === activeNoteId ? 1 : 0));

      ordered.forEach((n) => {
        if (n.id === this.hoveredId) return;
        const isActive = n.id === activeNoteId;
        const isDim = this.hoveredId && !connectedToHover.has(n.id);
        const maxLen = this.forceGlobal ? 15 : 6;
        const label = n.title.length > maxLen ? n.title.slice(0, maxLen) + "…" : n.title;

        ctx.save();
        if (isDim) ctx.globalAlpha = 0.24;
        const fontSize = this.forceGlobal ? 11.5 : 9.8;
        ctx.font = `${isActive ? "600" : "400"} ${fontSize}px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif`;
        const tw = ctx.measureText(label).width;
        const th = fontSize + 4;

        const preferAbove = !isActive && n.y < cy - 12;
        const candidates = preferAbove
          ? [n.y - n.r - 11, n.y + n.r + 13]
          : [n.y + n.r + 13, n.y - n.r - 11];

        let chosen = null;
        for (const ly of candidates) {
          const lx = Math.max(tw / 2 + 4, Math.min(this.w - tw / 2 - 4, n.x));
          const box = { x1: lx - tw / 2 - 3, y1: ly - th / 2 - 1, x2: lx + tw / 2 + 3, y2: ly + th / 2 + 1 };
          const collides = placedBoxes.some(
            (b) => !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2)
          );
          if (!collides || isActive) {
            chosen = { lx, ly, box };
            break;
          }
        }

        if (chosen) {
          placedBoxes.push(chosen.box);
          ctx.fillStyle = graphBg;
          ctx.globalAlpha = isDim ? 0.2 : 0.86;
          ctx.fillRect(chosen.box.x1, chosen.box.y1, chosen.box.x2 - chosen.box.x1, chosen.box.y2 - chosen.box.y1);
          ctx.globalAlpha = isDim ? 0.24 : 1;
          ctx.fillStyle = isActive ? inkStrong : inkMuted;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, chosen.lx, chosen.ly);
        }
        ctx.restore();
      });

      if (this.hoveredId) {
        const hn = nodeMap.get(this.hoveredId);
        if (hn) {
          ctx.save();
          ctx.font = `600 11.5px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif`;
          const textW = ctx.measureText(hn.title).width;
          const boxW = textW + 14;
          const boxH = 22;
          let bx = hn.x - boxW / 2;
          let by = hn.y - hn.r - boxH - 8;
          if (bx < 6) bx = 6;
          if (bx + boxW > this.w - 6) bx = this.w - boxW - 6;
          if (by < 6) by = hn.y + hn.r + 8;

          ctx.fillStyle = bgPop;
          ctx.strokeStyle = inkStrong;
          ctx.lineWidth = 1;
          ctx.fillRect(bx, by, boxW, boxH);
          ctx.strokeRect(bx, by, boxW, boxH);

          ctx.fillStyle = inkStrong;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(hn.title, bx + boxW / 2, by + boxH / 2 + 0.5);
          ctx.restore();
        }
      }
    }

    hitTest(evt) {
      const rect = this.canvas.getBoundingClientRect();
      const mx = evt.clientX - rect.left;
      const my = evt.clientY - rect.top;
      for (let i = this.nodes.length - 1; i >= 0; i--) {
        const n = this.nodes[i];
        if (Math.hypot(n.x - mx, n.y - my) <= n.r + 9) return n;
      }
      return null;
    }

    bindEvents() {
      if (!this.canvas) return;

      this.canvas.addEventListener("mousedown", (evt) => {
        const hit = this.hitTest(evt);
        if (hit) {
          this.dragNode = hit;
          this.dragMoved = false;
          this.dragStart = { x: evt.clientX, y: evt.clientY };
        }
      });

      window.addEventListener("mousemove", (evt) => {
        if (!this.dragNode) return;
        const rect = this.canvas.getBoundingClientRect();
        if (Math.hypot(evt.clientX - this.dragStart.x, evt.clientY - this.dragStart.y) > 4) {
          this.dragMoved = true;
        }
        this.dragNode.x = Math.max(16, Math.min(this.w - 16, evt.clientX - rect.left));
        this.dragNode.y = Math.max(16, Math.min(this.h - 16, evt.clientY - rect.top));
        this.simulate(4);
        this.draw();
      });

      window.addEventListener("mouseup", () => {
        if (this.dragNode) {
          const clicked = !this.dragMoved ? this.dragNode : null;
          this.dragNode = null;
          if (clicked) {
            if (this.onNavigate) this.onNavigate(clicked.id);
            else openNote(clicked.id);
          }
        }
      });

      this.canvas.addEventListener("mousemove", (evt) => {
        if (this.dragNode) return;
        const hit = this.hitTest(evt);
        const nextId = hit ? hit.id : null;
        this.canvas.style.cursor = hit ? "pointer" : "grab";
        if (nextId !== this.hoveredId) {
          this.hoveredId = nextId;
          this.draw();
        }
      });

      this.canvas.addEventListener("mouseleave", () => {
        if (this.hoveredId) {
          this.hoveredId = null;
          this.draw();
        }
      });
    }
  }

  let sidebarGraph = null;
  let modalGraph = null;

  function openGraphModal() {
    document.getElementById("graphModal")?.classList.remove("hidden");
    requestAnimationFrame(() => {
      modalGraph?.syncData();
    });
  }

  function closeGraphModal() {
    document.getElementById("graphModal")?.classList.add("hidden");
  }

  // =========================================================================
  // Evergreen Editor + Quick [[Wikilink]] Insert Bar
  // =========================================================================
  function renderQuickLinkBar() {
    const bar = document.getElementById("quickLinkBar");
    const textarea = document.getElementById("editBody");
    if (!bar || !textarea) return;
    bar.innerHTML = notes
      .map((n) => `<button type="button" class="quick-link-chip" data-insert-title="${escapeHtml(n.title)}">[[${escapeHtml(n.title)}]]</button>`)
      .join("");
    bar.querySelectorAll("[data-insert-title]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snippet = `[[${btn.dataset.insertTitle}]]`;
        const start = textarea.selectionStart ?? textarea.value.length;
        const end = textarea.selectionEnd ?? textarea.value.length;
        textarea.value = textarea.value.slice(0, start) + snippet + textarea.value.slice(end);
        textarea.focus();
        textarea.setSelectionRange(start + snippet.length, start + snippet.length);
      });
    });
  }

  function startNewNote(presetTitle = "", presetBody = "") {
    editingNoteId = null;
    document.getElementById("editorHeading").textContent = "新建常青笔记";
    document.getElementById("editTitle").value = presetTitle;
    document.getElementById("editStage").value = "seedling";
    document.getElementById("editTags").value = "";
    document.getElementById("editSummary").value = "";
    document.getElementById("editFormula").value = "";
    document.getElementById("editBody").value =
      presetBody ||
      (presetTitle
        ? `## 核心思考\n围绕 **${presetTitle}** 记录你的理解，可用 [[欢迎来到 Jing 的数字花园]] 或 [[常青笔记与写作工作流]] 建立双向关联。\n`
        : "");
    renderQuickLinkBar();
    showView("edit");
    document.getElementById("editTitle").focus();
  }

  function startEditNote(note) {
    editingNoteId = note.id;
    document.getElementById("editorHeading").textContent = `编辑：${note.title}`;
    document.getElementById("editTitle").value = note.title;
    document.getElementById("editStage").value = note.stage || "seedling";
    document.getElementById("editTags").value = (note.tags || []).join(", ");
    document.getElementById("editSummary").value = note.summary || "";
    document.getElementById("editFormula").value = note.formula || "";
    document.getElementById("editBody").value = note.body || "";
    renderQuickLinkBar();
    showView("edit");
  }

  function handleSaveNote() {
    const title = document.getElementById("editTitle").value.trim();
    const stage = document.getElementById("editStage").value;
    const tags = document
      .getElementById("editTags")
      .value.split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean);
    const summary = document.getElementById("editSummary").value.trim();
    const formula = document.getElementById("editFormula").value.trim();
    const body = document.getElementById("editBody").value.trim();

    if (!title) return showToast("请先填写笔记标题");
    const today = new Date().toISOString().slice(0, 10);

    if (editingNoteId) {
      const target = notes.find((n) => n.id === editingNoteId);
      if (target) {
        Object.assign(target, { title, stage, tags, summary, formula, body, updatedAt: today });
      }
      saveNotes();
      openNote(editingNoteId);
      showToast("笔记已保存并更新图谱");
    } else {
      const id = "note-" + Date.now();
      notes.unshift({ id, title, stage, tags, summary, formula, body, updatedAt: today });
      saveNotes();
      openNote(id);
      showToast("新笔记已种入数字花园");
    }
  }

  // =========================================================================
  // Spotlight Command Palette (Keyboard-Navigable Ctrl/Cmd + K)
  // =========================================================================
  function openCmdPalette() {
    document.getElementById("cmdModal")?.classList.remove("hidden");
    cmdSelectedIdx = 0;
    const input = document.getElementById("cmdInput");
    if (input) {
      input.value = "";
      input.focus();
    }
    renderCmdResults("");
  }

  function closeCmdPalette() {
    document.getElementById("cmdModal")?.classList.add("hidden");
  }

  function renderCmdResults(query) {
    const box = document.getElementById("cmdResults");
    if (!box) return;
    const q = query.trim().toLowerCase();

    const matchedNotes = notes.filter((n) => {
      if (!q) return true;
      return `${n.title} ${n.summary} ${(n.tags || []).join(" ")} ${n.body}`.toLowerCase().includes(q);
    });

    const actions = [
      { key: "index", title: "查看「关于与近况 · Index & Now」", meta: "目录" },
      { key: "toolkit", title: "打开写作与专注工具箱（字数统计 / 排版留白 / 专注计时）", meta: "工具" },
      { key: "scratchpad", title: "打开今日随手便签（Scratchpad）", meta: "便签" },
      { key: "graph", title: "展开全景知识关系星图", meta: "图谱" },
      { key: "new", title: "新建常青笔记", meta: "撰写" }
    ].filter((a) => !q || `${a.title} ${a.meta}`.toLowerCase().includes(q));

    const items = [
      ...matchedNotes.map((n) => ({
        type: "note",
        id: n.id,
        glyph: (STAGE_META[n.stage] || STAGE_META.seedling).glyph,
        cls: (STAGE_META[n.stage] || STAGE_META.seedling).cls,
        title: n.title,
        meta: (n.tags || []).slice(0, 2).map((t) => `#${t}`).join(" ")
      })),
      ...actions.map((a) => ({
        type: "action",
        key: a.key,
        glyph: "→",
        cls: "",
        title: a.title,
        meta: a.meta
      }))
    ];

    cmdSelectedIdx = Math.max(0, Math.min(cmdSelectedIdx, Math.max(0, items.length - 1)));

    box.innerHTML = items.length
      ? items
          .map(
            (item, idx) => `
          <button type="button" class="cmd-item ${idx === cmdSelectedIdx ? "selected" : ""}" data-cmd-idx="${idx}">
            <span><span class="${item.cls} mono" style="margin-right:8px;">${item.glyph}</span><strong>${escapeHtml(item.title)}</strong></span>
            <span class="cmd-item-meta mono">${escapeHtml(item.meta)}</span>
          </button>`
          )
          .join("")
      : `<div style="padding:18px; text-align:center; font-size:13px; color:var(--ink-muted);">未找到匹配的笔记或命令</div>`;

    box._items = items;
    box.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => executeCmdItem(items[Number(btn.dataset.cmdIdx)]));
    });
  }

  function executeCmdItem(item) {
    if (!item) return;
    closeCmdPalette();
    if (item.type === "note") {
      openNote(item.id);
    } else if (item.key === "index") {
      showView("index");
    } else if (item.key === "toolkit") {
      showView("toolkit");
    } else if (item.key === "scratchpad") {
      showView("scratchpad");
    } else if (item.key === "graph") {
      openGraphModal();
    } else if (item.key === "new") {
      startNewNote();
    }
  }

  // =========================================================================
  // Studio Reading & Writing Toolkit (Text Metrics + Symbols + Focus Timer)
  // =========================================================================
  function initToolkit() {
    // 01. Text Metrics & Pangu CJK/Latin Spacing Formatter
    const textInput = document.getElementById("tkTextInput");
    const cjkOut = document.getElementById("tkCjkCount");
    const wordOut = document.getElementById("tkWordCount");
    const readOut = document.getElementById("tkReadTime");
    const linkOut = document.getElementById("tkLinkCount");

    function updateMetrics() {
      if (!textInput) return;
      const val = textInput.value || "";
      const cjk = (val.match(/[\u4e00-\u9fff]/g) || []).length;
      const words = (val.replace(/[\u4e00-\u9fff]/g, " ").match(/[A-Za-z0-9_]+/g) || []).length;
      const links = extractWikilinks(val).length;
      const mins = cjk + words === 0 ? 0 : Math.max(1, Math.round(cjk / 320 + words / 200));

      if (cjkOut) cjkOut.textContent = String(cjk);
      if (wordOut) wordOut.textContent = String(words);
      if (readOut) readOut.textContent = `${mins} min`;
      if (linkOut) linkOut.textContent = String(links);
    }

    textInput?.addEventListener("input", updateMetrics);
    updateMetrics();

    document.getElementById("btnFormatSpacing")?.addEventListener("click", () => {
      if (!textInput || !textInput.value.trim()) return showToast("请先输入或粘贴文本");
      const formatted = textInput.value
        .replace(/([\u4e00-\u9fff])([A-Za-z0-9])/g, "$1 $2")
        .replace(/([A-Za-z0-9])([\u4e00-\u9fff])/g, "$1 $2");
      textInput.value = formatted;
      updateMetrics();
      showToast("已在中英文与数字间补充排版留白");
    });

    document.getElementById("btnCopyText")?.addEventListener("click", async () => {
      if (!textInput || !textInput.value) return showToast("当前没有可复制的文本");
      try {
        await navigator.clipboard.writeText(textInput.value);
        showToast("已复制到剪贴板");
      } catch (e) {
        textInput.select();
        document.execCommand("copy");
        showToast("已复制到剪贴板");
      }
    });

    document.getElementById("btnClearText")?.addEventListener("click", () => {
      if (!textInput) return;
      textInput.value = "";
      updateMetrics();
    });

    // 02. Monograph Symbol Board
    const symbolGrid = document.getElementById("symbolGrid");
    if (symbolGrid) {
      symbolGrid.innerHTML = MONOGRAPH_SYMBOLS.map(
        (s) =>
          `<button type="button" class="symbol-btn" data-copy-sym="${escapeHtml(s.ch)}" title="点击复制 ${escapeHtml(s.name)}">${escapeHtml(s.ch)}<span>${escapeHtml(s.name)}</span></button>`
      ).join("");
      symbolGrid.querySelectorAll("[data-copy-sym]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const sym = btn.dataset.copySym;
          try {
            await navigator.clipboard.writeText(sym);
          } catch (e) {}
          showToast(`已复制符号 ${sym}`);
        });
      });
    }

    // 03. Pomodoro Timer with 25m / 50m / 5m Presets
    let pomoBaseMinutes = 25;
    let pomoSeconds = 25 * 60;
    let pomoTimer = null;
    const disp = document.getElementById("pomoDisplay");
    const btnToggle = document.getElementById("btnPomoToggle");

    function renderPomo() {
      const m = String(Math.floor(pomoSeconds / 60)).padStart(2, "0");
      const s = String(pomoSeconds % 60).padStart(2, "0");
      if (disp) disp.textContent = `${m}:${s}`;
    }

    function stopPomo(reset = false) {
      clearInterval(pomoTimer);
      pomoTimer = null;
      if (reset) pomoSeconds = pomoBaseMinutes * 60;
      if (btnToggle) btnToggle.textContent = reset ? "开始专注" : "继续专注";
      renderPomo();
    }

    document.querySelectorAll("[data-pomo-min]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-pomo-min]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        pomoBaseMinutes = Number(btn.dataset.pomoMin) || 25;
        stopPomo(true);
      });
    });

    btnToggle?.addEventListener("click", () => {
      if (pomoTimer) {
        stopPomo(false);
      } else {
        btnToggle.textContent = "暂停";
        pomoTimer = setInterval(() => {
          if (pomoSeconds > 0) {
            pomoSeconds--;
            renderPomo();
          } else {
            stopPomo(true);
            showToast(`专注周期（${pomoBaseMinutes} 分钟）已完成，稍作休息吧`);
          }
        }, 1000);
      }
    });

    document.getElementById("btnPomoReset")?.addEventListener("click", () => stopPomo(true));
  }

  function initScratchpad() {
    const input = document.getElementById("scratchpadInput");
    const status = document.getElementById("scratchpadStatus");
    const count = document.getElementById("scratchpadCount");
    if (!input) return;

    try {
      const saved = localStorage.getItem(SCRATCHPAD_KEY);
      if (saved) input.value = saved;
    } catch (e) {}

    function updateMeta(savedNow) {
      const len = input.value.trim().length;
      if (count) count.textContent = `${len} 字`;
      if (status && savedNow) {
        const now = new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
        status.textContent = `已自动保存于 ${now}`;
      }
    }
    updateMeta(false);

    input.addEventListener("input", () => {
      try {
        localStorage.setItem(SCRATCHPAD_KEY, input.value);
      } catch (e) {}
      updateMeta(true);
    });

    document.getElementById("btnSproutScratchpad")?.addEventListener("click", () => {
      const text = input.value.trim();
      if (!text) return showToast("便签还是空的，先写下一些灵感吧");
      const firstLine = text.split(/\r?\n/)[0].replace(/^[-*#\s]+/, "").slice(0, 28);
      startNewNote(firstLine || "未命名灵感", text);
      showToast("已载入编辑器，可补充标签与 [[双链]] 后保存");
    });
  }

  function exportGardenMarkdown() {
    const out = [
      "# jing-work.studio — 数字花园全量备份",
      `导出时间：${new Date().toLocaleString("zh-CN")}`,
      ""
    ];
    notes.forEach((n) => {
      const st = STAGE_META[n.stage] || STAGE_META.seedling;
      out.push("---");
      out.push(`# ${n.title}`);
      out.push(`> 状态：${st.full} | 标签：${(n.tags || []).join(", ")} | 更新：${n.updatedAt}`);
      if (n.summary) out.push(`> 摘要：${n.summary}`);
      if (n.formula) out.push(`\n\`${n.formula}\`\n`);
      out.push(n.body);
      out.push("");
    });
    const blob = new Blob([out.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jing-work-digital-garden.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("数字花园 Markdown 备份已导出");
  }

  // =========================================================================
  // Bootstrap
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    function applyTheme(t) {
      const valid = ["paper", "mono", "dark"].includes(t) ? t : "paper";
      root.setAttribute("data-theme", valid);
      try {
        localStorage.setItem(THEME_KEY, valid);
      } catch (e) {}
      document.querySelectorAll("[data-set-theme]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.setTheme === valid);
      });
      renderDitherBanner();
      sidebarGraph?.draw();
      modalGraph?.draw();
    }

    const storedV2 = localStorage.getItem(THEME_KEY);
    const storedLegacy = localStorage.getItem(LEGACY_THEME_KEY);
    const initialTheme = storedV2 || (storedLegacy === "dark" ? "dark" : "paper");
    applyTheme(initialTheme);

    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
    });

    document.getElementById("brandHome")?.addEventListener("click", (e) => {
      e.preventDefault();
      openNote(notes[0].id);
    });
    document.getElementById("navNotes")?.addEventListener("click", () => {
      showView("read");
      renderActiveNote();
    });
    document.getElementById("navIndex")?.addEventListener("click", () => showView("index"));
    document.getElementById("navToolkit")?.addEventListener("click", () => showView("toolkit"));
    document.getElementById("navScratchpad")?.addEventListener("click", () => showView("scratchpad"));
    document.getElementById("btnNewNote")?.addEventListener("click", () => startNewNote());
    document.getElementById("btnOpenIndexPortal")?.addEventListener("click", () => showView("index"));

    document.querySelectorAll("[data-jump-note]").forEach((btn) => {
      btn.addEventListener("click", () => openNote(btn.dataset.jumpNote));
    });
    document.querySelectorAll("[data-jump-view]").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.jumpView));
    });

    document.querySelectorAll("#stageFilters .stage-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#stageFilters .stage-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        stageFilter = tab.dataset.stage;
        renderExplorer();
      });
    });
    document.getElementById("btnClearTag")?.addEventListener("click", () => {
      tagFilter = null;
      renderExplorer();
      renderTagCloud();
    });

    document.getElementById("btnSaveNote")?.addEventListener("click", handleSaveNote);
    document.getElementById("btnCancelEdit")?.addEventListener("click", () => showView("read"));
    document.getElementById("btnCloseToolkit")?.addEventListener("click", () => showView("read"));
    document.getElementById("btnExportGarden")?.addEventListener("click", exportGardenMarkdown);
    document.getElementById("btnResetGarden")?.addEventListener("click", () => {
      if (confirm("确定重置为默认示例数字花园吗？（自定义笔记将被清除）")) {
        notes = JSON.parse(JSON.stringify(SEED_NOTES));
        saveNotes();
        tagFilter = null;
        stageFilter = "all";
        openNote(notes[0].id);
        showToast("已恢复默认示例数字花园");
      }
    });

    document.getElementById("btnMobileNav")?.addEventListener("click", () => {
      const sb = document.getElementById("leftSidebar");
      const bd = document.getElementById("mobileBackdrop");
      const willOpen = !sb?.classList.contains("mobile-open");
      sb?.classList.toggle("mobile-open", willOpen);
      bd?.classList.toggle("hidden", !willOpen);
      document.getElementById("btnMobileNav")?.setAttribute("aria-expanded", String(willOpen));
    });
    document.getElementById("mobileBackdrop")?.addEventListener("click", closeMobileSidebar);

    document.getElementById("btnToggleToc")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const list = document.getElementById("tocList");
      const expanded = btn.getAttribute("aria-expanded") !== "false";
      btn.setAttribute("aria-expanded", String(!expanded));
      list?.classList.toggle("collapsed", expanded);
    });

    sidebarGraph = new ForceGraphController(document.getElementById("graphCanvas"), {
      forceGlobal: false
    });
    modalGraph = new ForceGraphController(document.getElementById("graphModalCanvas"), {
      forceGlobal: true,
      onNavigate: (id) => {
        closeGraphModal();
        openNote(id);
      }
    });

    document.getElementById("btnGraphScope")?.addEventListener("click", (e) => {
      graphGlobalMode = !graphGlobalMode;
      e.target.textContent = graphGlobalMode ? "局部" : "全局";
      sidebarGraph?.syncData();
    });
    document.getElementById("btnGraphExpand")?.addEventListener("click", openGraphModal);
    document.getElementById("btnCloseGraphModal")?.addEventListener("click", closeGraphModal);
    document.getElementById("graphModal")?.addEventListener("click", (e) => {
      if (e.target.id === "graphModal") closeGraphModal();
    });

    document.getElementById("btnOpenSearch")?.addEventListener("click", openCmdPalette);
    document.getElementById("cmdInput")?.addEventListener("input", (e) => {
      cmdSelectedIdx = 0;
      renderCmdResults(e.target.value);
    });
    document.getElementById("cmdModal")?.addEventListener("click", (e) => {
      if (e.target.id === "cmdModal") closeCmdPalette();
    });

    document.addEventListener("keydown", (e) => {
      const cmdOpen = !document.getElementById("cmdModal")?.classList.contains("hidden");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdOpen) closeCmdPalette();
        else openCmdPalette();
        return;
      }
      if (cmdOpen) {
        const box = document.getElementById("cmdResults");
        const items = box?._items || [];
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdSelectedIdx = (cmdSelectedIdx + 1) % Math.max(1, items.length);
          renderCmdResults(document.getElementById("cmdInput")?.value || "");
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdSelectedIdx = (cmdSelectedIdx - 1 + Math.max(1, items.length)) % Math.max(1, items.length);
          renderCmdResults(document.getElementById("cmdInput")?.value || "");
        } else if (e.key === "Enter" && items[cmdSelectedIdx]) {
          e.preventDefault();
          executeCmdItem(items[cmdSelectedIdx]);
        } else if (e.key === "Escape") {
          closeCmdPalette();
        }
        return;
      }
      if (e.key === "Escape") {
        closeGraphModal();
        closeMobileSidebar();
        hidePopoverImmediate();
      }
    });

    initToolkit();
    initScratchpad();
    window.addEventListener("resize", () => {
      sidebarGraph?.syncData();
      if (!document.getElementById("graphModal")?.classList.contains("hidden")) {
        modalGraph?.syncData();
      }
    });

    const hash = location.hash.replace(/^#/, "");
    if (hash === "index" || hash === "toolkit" || hash === "scratchpad") {
      renderActiveNote();
      showView(hash);
    } else if (hash && notes.some((n) => n.id === hash)) {
      activeNoteId = hash;
      renderActiveNote();
    } else {
      renderActiveNote();
    }
  });
})();
