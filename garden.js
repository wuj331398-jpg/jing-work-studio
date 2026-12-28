(function () {
  const STORAGE_KEY = "jing-work-garden-notes-v1";
  const THEME_KEY = "jing-work-garden-theme";

  const STAGE_META = {
    evergreen: { icon: "🌳", label: "🌳 常青笔记" },
    budding: { icon: "🌿", label: "🌿 整理中" },
    seedling: { icon: "🌱", label: "🌱 萌芽想法" }
  };

  const SEED_NOTES = [
    {
      id: "welcome",
      title: "欢迎来到 Jing 的数字花园",
      stage: "evergreen",
      tags: ["索引", "Now", "数字花园"],
      updatedAt: "2026-12-28",
      summary: "jing-work.studio 的入口节点：这里不是静态简历，而是一座持续生长的物理科研思考与工程笔记花园。",
      formula: "Digital Garden = 常青笔记 × 双向链接 × 科研微工具箱",
      body: `欢迎来到 **jing-work.studio**。与按时间线排列的传统博客不同，这里受 [[常青笔记与科研工作流]] 的启发，是一个围绕概念持续迭代、彼此链接的「数字花园」。

## 如何使用这座花园
- **悬停预览（Gwern 风格）**：将鼠标停留在任意蓝色双链词条上，即可原地浮出核心摘要与公式，无需中断阅读流。
- **图谱漫游（Quartz 风格）**：点击右侧「知识关系图谱」中的任意节点，沿概念网络自由探索。
- **随时创作与检索**：点击右上角「+ 新建笔记」记录新想法（支持 \`[[标题]]\` 自动建链），或按 **Ctrl + K** 随时极速检索。
- **科研微工具箱**：点击顶部「🧰 工具箱」可即时换算凝聚态物理单位（eV / K / THz / μm / T）或开启专注计时。

## Now · 近期专注
- 系统整理 [[自旋电子学核心知识图谱]]，重点深挖 [[Δ₁ 对称相干隧穿与 MgO 势垒]] 与 [[自旋轨道矩（SOT）与无外场翻转]]。
- 追踪凝聚态新磁相前沿：[[交错磁体（Altermagnetism）笔记]]。
- 打磨交互式教学与可视化工具，完整物理实验平台见左侧「自旋电子学课程门户」。`
    },
    {
      id: "spintronics-map",
      title: "自旋电子学核心知识图谱",
      stage: "evergreen",
      tags: ["自旋电子学", "MOC", "物理"],
      updatedAt: "2026-12-26",
      summary: "自旋电子学课程与科研研究的枢纽地图（Map of Content），串联读出物理、写入动力学与拓扑前沿。",
      formula: "自旋产生 (SHE/FM) → 输运与读出 (GMR/TMR) → 操控写入 (STT/SOT) → 拓扑与超快 (Skyrmion/AM)",
      body: `自旋电子学（Spintronics）同时利用电子的电荷与内禀自旋自由度，目标是突破传统电荷器件的挥发性与静态漏电瓶颈。

## 核心物理主线
- **高灵敏电学读出**：从莫特两电流模型下的巨磁阻（GMR），演进到 [[Δ₁ 对称相干隧穿与 MgO 势垒]] 驱动的超高室温隧穿磁阻（TMR）。
- **全电学磁矩写入**：理解宏观磁矩演化需从 [[LLG 磁矩动力学与 STT 翻转]] 切入；为了解耦读写通道并实现亚纳秒写入，工业界与学术界正加速转向 [[自旋轨道矩（SOT）与无外场翻转]]。
- **拓扑与太赫兹新前沿**：界面 DMI 相互作用催生了受拓扑保护的 [[磁斯格明子（Skyrmion）与拓扑保护]]；而兼具零杂散场与强自旋劈裂的 [[交错磁体（Altermagnetism）笔记]] 正在开启太赫兹自旋器件新纪元。

## 延伸阅读方法
建议在读每篇原始论文（如 Fert 1988、Yuasa 2004、Slonczewski 1996）时，按 [[常青笔记与科研工作流]] 将核心推导抽离成独立原子节点并互相链接。`
    },
    {
      id: "mgo-tunneling",
      title: "Δ₁ 对称相干隧穿与 MgO 势垒",
      stage: "evergreen",
      tags: ["TMR", "MTJ", "能带对称"],
      updatedAt: "2026-12-24",
      summary: "为何外延 bcc-Fe/MgO(001)/Fe 能突破非晶 AlO_x 的 70% 上限，将室温 TMR 推高至 200%–600% 以上。",
      formula: "TMR = 2P₁P₂ / (1 − P₁P₂)   |   衰减常数排序: κ(Δ₁) < κ(Δ₅) < κ(Δ₂)",
      body: `早期的 Jullière 模型仅基于铁磁电极费米面态密度估算 TMR，在非晶 AlO_x 势垒中因波矢散射混合，室温 TMR 长期受限于 ~70%。

## 相干自旋过滤的核心机制
- 在晶格高度匹配的 bcc-Fe(001)/MgO(001) 外延界面中，电子隧穿时面内波矢 k_∥ 与布洛赫波函数对称性严格守恒。
- 第一性原理计算（Butler 2001）表明：MgO(001) 禁带中 **Δ₁ 对称态（s-p-d 杂化态）** 的复波矢虚部 κ 最小，隧穿衰减最慢。
- 恰好 bcc-Fe 沿 [001] 方向在费米面附近**仅有多数自旋存在 Δ₁ 能带**，少数自旋存在能隙，从而在厚势垒下形成近乎 100% 的自旋过滤器！

## 工艺中的“非晶→结晶”智慧
实际量产的 CoFeB/MgO/CoFeB 结（用于 [[LLG 磁矩动力学与 STT 翻转]] 中的 p-MTJ）沉积时 CoFeB 为极平整的非晶态，退火时以 MgO(001) 为模板固态外延结晶成 bcc(001)，同时 Ta/W 缓冲层充当吸硼层抽走 B 原子。

返回总图：[[自旋电子学核心知识图谱]]。`
    },
    {
      id: "llg-stt",
      title: "LLG 磁矩动力学与 STT 翻转",
      stage: "evergreen",
      tags: ["LLG", "STT", "MRAM"],
      updatedAt: "2026-12-25",
      summary: "朗道-利夫希茨-吉尔伯特方程与 Slonczewski 自旋转移力矩的竞争机制，决定垂直 p-MTJ 的临界翻转电流。",
      formula: "dm/dt = −γ (m × H_eff) + α (m × dm/dt) + γ a_J [m × (m × p)]",
      body: `理解一切纳米磁性器件的动态行为，都绕不开 LLG 方程。

## 三项力矩的物理直觉
- **拉莫尔进动项** \`−γ (m × H_eff)\`：垂直于 m 与有效场，驱动磁矩以 ~28 GHz/T 高速进动。
- **吉尔伯特阻尼项** \`α (m × dm/dt)\`：耗散进动能量，将磁矩拉向有效场平衡位置。
- **Slonczewski STT 项**：垂直流经 [[Δ₁ 对称相干隧穿与 MgO 势垒]] 的自旋极化电流将横向自旋角动量传递给自由层，起到**反阻尼（Anti-damping）**作用；当电流超过临界密度 J_c 时，等效阻尼变负，磁矩螺旋发散完成 180° 翻转。

## 两端 STT-MRAM 的固有权衡
两端结构中读写共用同一 MgO 势垒，高速大电流写入容易诱发势垒电击穿与读干扰，这也是 [[自旋轨道矩（SOT）与无外场翻转]] 兴起的根本驱动力。详见 [[自旋电子学核心知识图谱]]。`
    },
    {
      id: "sot-switching",
      title: "自旋轨道矩（SOT）与无外场翻转",
      stage: "budding",
      tags: ["SOT", "SHE", "重金属"],
      updatedAt: "2026-12-27",
      summary: "利用重金属自旋霍尔效应实现读写路径分离、亚纳秒级超快翻转，以及打破面内对称性的无外场工程路线。",
      formula: "J_s = (ħ / 2e) · θ_SH (σ × J_c)   |   t_write < 1 ns, Endurance > 10¹⁵",
      body: `相比 [[LLG 磁矩动力学与 STT 翻转]]，三端 SOT-MRAM 将大写入电流限制在底层重金属沟道（Pt、β-Ta、β-W）中，彻底保护了脆弱的 MgO 隧道势垒。

## 为什么垂直磁化 SOT 需要打破对称性？
- 纯面内极化的自旋霍尔流（σ 沿 y）将垂直磁矩推向面内后，+z 与 −z 两个终态能量完全对称，必须借助沿电流方向的小面内场或内建对称性破缺才能确定性翻转。
- 当前正在对比的 4 条无外场路线：反铁磁交换偏置、STT+SOT 复合辅助、楔形结构梯度，以及低对称量子材料（如 WTe₂）直接产生面外 z-极化自旋流。

## 材料选型待深入思考
高阻拓扑绝缘体（如 Bi₂Se₃）虽有超高等效 θ_SH，但需警惕上方低阻铁磁层的电流分流效应，工程优值应综合评估 θ_SH² / ρ。关联前沿：[[交错磁体（Altermagnetism）笔记]]。`
    },
    {
      id: "skyrmion-topo",
      title: "磁斯格明子（Skyrmion）与拓扑保护",
      stage: "budding",
      tags: ["Skyrmion", "DMI", "拓扑"],
      updatedAt: "2026-12-27",
      summary: "由 DMI 反对称交换稳定的纳米手性磁涡旋，携带整数拓扑荷 Q = ±1，具备极低驱动电流与类脑计算潜力。",
      formula: "Q = (1 / 4π) ∬ m · (∂_x m × ∂_y m) dx dy = ±1   |   G × v + αD·v = F_spin",
      body: `在重金属/铁磁界面（反演对称破缺 + 强自旋轨道耦合），Dzyaloshinskii-Moriya 相互作用（DMI）与海森堡交换竞争，形成稳定的刺猬型 Néel Skyrmion。

## 拓扑保护与斯格明子霍尔效应
- 整数拓扑荷 Q = ±1 意味着斯格明子无法通过连续形变平滑退化为均匀铁磁态，驱动临界电流可比磁畴壁低 4–5 个数量级。
- 根据 Thiele 方程，非零拓扑回转矢量 G 会引发横向马格努斯偏转（斯格明子霍尔效应），容易让颗粒撞向赛道边缘湮灭。
- **优雅解法**：利用合成反铁磁（SAF）双层耦合，使上下两层斯格明子 Q_1 + Q_2 = 0，马格努斯力精确抵消，速度突破 1000 m/s！

关联：[[自旋电子学核心知识图谱]]、[[自旋轨道矩（SOT）与无外场翻转]]（SOT 脉冲常用于斯格明子成核与驱动）。`
    },
    {
      id: "altermagnetism",
      title: "交错磁体（Altermagnetism）笔记",
      stage: "seedling",
      tags: ["前沿", "交错磁体", "太赫兹"],
      updatedAt: "2026-12-28",
      summary: "兼具反铁磁零净磁矩（无杂散场、THz 速度）与铁磁动量空间强自旋劈裂的第三类共线磁相。",
      formula: "M_net = 0   且   E_↑(k) ≠ E_↓(k) （晶体旋转对称连接相反子晶格）",
      body: `这是一篇正在萌芽中的前沿追踪笔记，基于 Šmejkal 等人在 Phys. Rev. X (2022) 与近期 Spin-ARPES 实验突破整理。

## 为什么交错磁体如此激动人心？
- 传统铁磁体（见 [[Δ₁ 对称相干隧穿与 MgO 势垒]]）电学读出信号强，但存在杂散场串扰且动力学停留在 GHz 频段。
- 传统反铁磁体无杂散场且响应高达太赫兹（THz），但能带自旋简并导致电学读出极其困难。
- **交错磁体（RuO₂, MnTe, CrSb）** 打破了这一两难：相反自旋子晶格由晶体旋转/镜面而非平移/反演相连，因而在保持零净磁矩的同时产生高达 ~1 eV 的动量空间自旋劈裂！

## 待调研问题
- 交错磁体隧道结（AM-MTJ）在室温下的晶向依赖 TMR 上限能达到多少？
- 自旋劈裂力矩（Spin-Splitting Torque）与 [[自旋轨道矩（SOT）与无外场翻转]] 的本质对称性差异。`
    },
    {
      id: "evergreen-workflow",
      title: "常青笔记与科研工作流",
      stage: "evergreen",
      tags: ["方法论", "写作", "效率"],
      updatedAt: "2026-12-28",
      summary: "融合 Andy Matuschak 常青笔记法、Gwern 悬停引用与 Quartz 知识图谱的个人学习方法沉淀。",
      formula: "输入精读 → 原子化概念拆解 → 双向链接入网 → 持续修订成熟 (🌱→🌿→🌳)",
      body: `记笔记的终点不应该是把文件夹塞满再也不看的 PDF，而是构建一座像 [[欢迎来到 Jing 的数字花园]] 这样能够持续复用、相互激发的外部思维网络。

## 四条核心原则
- **原子化（Atomic）**：每篇笔记聚焦一个清晰的核心概念（例如单独拆出 [[Δ₁ 对称相干隧穿与 MgO 势垒]] 而不是写一篇一万字的大杂烩）。
- **概念导向而非时间导向**：按物理机制和逻辑关系组织，而不是按“2026年12月第3周周记”归档。
- **密集双向链接**：写完新笔记时，主动思考“它和花园里哪 2–3 个已有概念冲突、互补或递进？”，立刻用 \`[[概念]]\` 连起来。
- **允许不完美公开成长**：新读到的前沿论文先作为 🌱 萌芽节点种下（例如 [[交错磁体（Altermagnetism）笔记]]），随着实验和推导加深再慢慢进化为 🌿 整理中 与 🌳 常青笔记。`
    }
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
  let stageFilter = "all";
  let editingNoteId = null; // null => creating new, string => editing existing
  let graphGlobalMode = false;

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
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findNoteByTitle(title) {
    const clean = title.trim().toLowerCase();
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

  function getBacklinks(targetNote) {
    return notes.filter((n) => {
      if (n.id === targetNote.id) return false;
      const links = extractWikilinks(n.body);
      return links.some((t) => t.toLowerCase() === targetNote.title.trim().toLowerCase());
    });
  }

  function renderInline(text) {
    let html = escapeHtml(text);
    // Bold **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Inline code `...`
    html = html.replace(/`([^`]+)`/g, '<code class="mono" style="background:var(--surface-soft);padding:1px 5px;border-radius:5px;font-size:0.9em;">$1</code>');
    // Wikilinks [[...]]
    html = html.replace(/\[\[([^\]]+)\]\]/g, (_, rawTitle) => {
      const target = findNoteByTitle(rawTitle);
      if (target) {
        return `<a class="wikilink" data-link-id="${target.id}" href="#${target.id}">${escapeHtml(rawTitle)}</a>`;
      }
      return `<a class="wikilink broken" data-missing-title="${escapeHtml(rawTitle)}" href="#new" title="点击创建此笔记">${escapeHtml(rawTitle)}</a>`;
    });
    return html;
  }

  function renderMarkdownBody(bodyText) {
    const lines = String(bodyText || "").split(/\r?\n/);
    const toc = [];
    let html = "";
    let inList = false;

    function closeList() {
      if (inList) {
        html += "</ul>";
        inList = false;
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
        html += `<h2 id="${hid}">${renderInline(heading)}</h2>`;
      } else if (line.startsWith("- ")) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${renderInline(line.slice(2).trim())}</li>`;
      } else {
        closeList();
        html += `<p>${renderInline(line)}</p>`;
      }
    });
    closeList();
    return { html, toc };
  }

  // View Switching
  function showView(mode) {
    document.getElementById("noteReaderView")?.classList.toggle("hidden", mode !== "read");
    document.getElementById("noteEditorView")?.classList.toggle("hidden", mode !== "edit");
    document.getElementById("toolkitView")?.classList.toggle("hidden", mode !== "toolkit");
    document.getElementById("leftSidebar")?.classList.remove("mobile-open");
  }

  // Left Explorer
  function renderExplorer() {
    const countAll = document.getElementById("countAll");
    if (countAll) countAll.textContent = String(notes.length);

    const container = document.getElementById("noteExplorer");
    if (!container) return;

    const list = notes.filter((n) => stageFilter === "all" || n.stage === stageFilter);
    container.innerHTML = list
      .map((n) => {
        const icon = STAGE_META[n.stage]?.icon || "📄";
        return `
        <button type="button" class="explorer-item ${n.id === activeNoteId ? "active" : ""}" data-open-id="${n.id}">
          <span>${icon}</span>
          <span class="explorer-item-title">${escapeHtml(n.title)}</span>
        </button>`;
      })
      .join("");

    container.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openNote(btn.dataset.openId));
    });
  }

  // Center Note Reader
  function renderActiveNote() {
    const note = notes.find((n) => n.id === activeNoteId) || notes[0];
    if (!note) return;
    activeNoteId = note.id;

    const stageInfo = STAGE_META[note.stage] || STAGE_META.seedling;
    const { html: bodyHtml, toc } = renderMarkdownBody(note.body);
    const backlinks = getBacklinks(note);

    const reader = document.getElementById("noteReaderView");
    if (reader) {
      reader.innerHTML = `
        <div class="article-meta-bar">
          <div class="meta-badges">
            <span class="stage-badge">${stageInfo.label}</span>
            ${(note.tags || []).map((t) => `<span class="tag-chip">#${escapeHtml(t)}</span>`).join("")}
            <span class="mono">更新于 ${escapeHtml(note.updatedAt || "今天")}</span>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="pill-btn" id="btnEditCurrent">✎ 编辑本页</button>
            ${notes.length > 1 ? `<button type="button" class="pill-btn" id="btnDeleteCurrent" style="color:var(--text-muted);">删除</button>` : ""}
          </div>
        </div>

        <h1 class="article-title">${escapeHtml(note.title)}</h1>
        <p class="article-lead">${escapeHtml(note.summary || "")}</p>

        ${note.formula ? `<div class="formula-banner mono">${escapeHtml(note.formula)}</div>` : ""}

        <div class="article-body">${bodyHtml}</div>

        <div class="article-backlinks">
          <div class="sidebar-title">引用了本笔记的反向链接 · Backlinks (${backlinks.length})</div>
          ${
            backlinks.length
              ? `<div class="backlink-cards">
                  ${backlinks
                    .map(
                      (b) => `
                    <button type="button" class="backlink-card" data-open-id="${b.id}">
                      <div class="backlink-card-title">${STAGE_META[b.stage]?.icon || "📄"} ${escapeHtml(b.title)}</div>
                      <div class="backlink-card-summary">${escapeHtml(b.summary || "")}</div>
                    </button>`
                    )
                    .join("")}
                </div>`
              : `<div style="font-size:13px; color:var(--text-muted);">暂无其他笔记反向引用本页。在其他笔记中写入 <code class="mono">[[${escapeHtml(note.title)}]]</code> 即可自动建立双向链接。</div>`
          }
        </div>
      `;

      document.getElementById("btnEditCurrent")?.addEventListener("click", () => startEditNote(note));
      document.getElementById("btnDeleteCurrent")?.addEventListener("click", () => {
        if (!confirm(`确定删除笔记「${note.title}」吗？`)) return;
        notes = notes.filter((x) => x.id !== note.id);
        saveNotes();
        openNote(notes[0].id);
        showToast("已删除该笔记");
      });

      reader.querySelectorAll("[data-open-id]").forEach((el) => {
        el.addEventListener("click", () => openNote(el.dataset.openId));
      });

      bindWikilinks(reader);
    }

    // Update Right Sidebar TOC & Mini Backlinks
    const tocList = document.getElementById("tocList");
    if (tocList) {
      tocList.innerHTML = toc.length
        ? toc.map((h) => `<li><a href="#${h.id}">${escapeHtml(h.text)}</a></li>`).join("")
        : `<li style="font-size:12px; color:var(--text-muted);">本页无二级小节</li>`;
    }

    const rightBl = document.getElementById("rightBacklinks");
    if (rightBl) {
      rightBl.innerHTML = backlinks.length
        ? backlinks
            .map(
              (b) => `<button type="button" class="backlink-mini-btn" data-open-id="${b.id}">← ${escapeHtml(b.title)}</button>`
            )
            .join("")
        : `<div style="font-size:12px; color:var(--text-muted);">暂无反向链接</div>`;
      rightBl.querySelectorAll("[data-open-id]").forEach((btn) => {
        btn.addEventListener("click", () => openNote(btn.dataset.openId));
      });
    }

    renderExplorer();
    drawGraph();
  }

  function openNote(id) {
    const exists = notes.find((n) => n.id === id);
    if (!exists) return;
    activeNoteId = id;
    hidePopover();
    showView("read");
    renderActiveNote();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Gwern-style Hover Popover
  const popoverEl = document.getElementById("linkPopover");

  function showPopoverForNote(note, anchorRect) {
    if (!popoverEl || !note) return;
    const stageInfo = STAGE_META[note.stage] || STAGE_META.seedling;
    popoverEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; color:var(--text-muted);">
        <span>${stageInfo.label}</span>
        <span class="mono">${escapeHtml(note.updatedAt || "")}</span>
      </div>
      <div class="popover-title">${escapeHtml(note.title)}</div>
      <p class="popover-summary">${escapeHtml(note.summary || note.body.slice(0, 110))}</p>
      ${note.formula ? `<div class="popover-formula mono">${escapeHtml(note.formula)}</div>` : ""}
    `;
    popoverEl.classList.remove("hidden");

    const popW = 340;
    const popH = popoverEl.offsetHeight || 160;
    let left = anchorRect.left;
    let top = anchorRect.bottom + 8;

    if (left + popW > window.innerWidth - 16) {
      left = Math.max(12, window.innerWidth - popW - 16);
    }
    if (top + popH > window.innerHeight - 14) {
      top = Math.max(12, anchorRect.top - popH - 8);
    }
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;
  }

  function hidePopover() {
    popoverEl?.classList.add("hidden");
  }

  function bindWikilinks(container) {
    container.querySelectorAll(".wikilink").forEach((link) => {
      const targetId = link.dataset.linkId;
      const missingTitle = link.dataset.missingTitle;

      if (targetId) {
        link.addEventListener("mouseenter", () => {
          const target = notes.find((n) => n.id === targetId);
          showPopoverForNote(target, link.getBoundingClientRect());
        });
        link.addEventListener("mouseleave", hidePopover);
        link.addEventListener("click", (e) => {
          e.preventDefault();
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

  // Interactive Knowledge Graph (Canvas)
  let graphNodes = [];
  let hoveredNodeId = null;

  function buildGraphData() {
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

    let visibleIds;
    if (graphGlobalMode) {
      visibleIds = new Set(notes.map((n) => n.id));
    } else {
      visibleIds = new Set([activeNoteId]);
      edges.forEach((e) => {
        if (e.a === activeNoteId) visibleIds.add(e.b);
        if (e.b === activeNoteId) visibleIds.add(e.a);
      });
    }

    const visibleNotes = notes.filter((n) => visibleIds.has(n.id));
    const visibleEdges = edges.filter((e) => visibleIds.has(e.a) && visibleIds.has(e.b));
    return { visibleNotes, visibleEdges };
  }

  function drawGraph() {
    const canvas = document.getElementById("graphCanvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(220, Math.floor(rect.width));
    const h = Math.max(180, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cs = getComputedStyle(document.documentElement);
    const accent = cs.getPropertyValue("--accent").trim();
    const textCol = cs.getPropertyValue("--text").trim();
    const mutedCol = cs.getPropertyValue("--text-muted").trim();
    const edgeCol = cs.getPropertyValue("--graph-edge").trim();
    const nodeCol = cs.getPropertyValue("--graph-node").trim();

    const { visibleNotes, visibleEdges } = buildGraphData();
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.34;

    const others = visibleNotes.filter((n) => n.id !== activeNoteId);
    graphNodes = visibleNotes.map((n) => {
      if (n.id === activeNoteId && !graphGlobalMode) {
        return { id: n.id, title: n.title, x: cx, y: cy, radius: 7.5 };
      }
      const idx = graphGlobalMode ? visibleNotes.indexOf(n) : others.indexOf(n);
      const count = graphGlobalMode ? visibleNotes.length : Math.max(1, others.length);
      const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
      return {
        id: n.id,
        title: n.title,
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        radius: n.id === activeNoteId ? 7.5 : 5.5
      };
    });

    const nodeMap = Object.fromEntries(graphNodes.map((gn) => [gn.id, gn]));

    // Draw edges
    visibleEdges.forEach((e) => {
      const a = nodeMap[e.a];
      const b = nodeMap[e.b];
      if (!a || !b) return;
      const highlight = hoveredNodeId && (e.a === hoveredNodeId || e.b === hoveredNodeId);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = highlight ? accent : edgeCol;
      ctx.lineWidth = highlight ? 1.8 : 1.1;
      ctx.stroke();
    });

    // Draw nodes & labels
    graphNodes.forEach((gn) => {
      const isActive = gn.id === activeNoteId;
      const isHover = gn.id === hoveredNodeId;
      ctx.beginPath();
      ctx.arc(gn.x, gn.y, isHover ? gn.radius + 2 : gn.radius, 0, Math.PI * 2);
      ctx.fillStyle = isActive || isHover ? accent : nodeCol;
      ctx.fill();

      const shortTitle = gn.title.length > 9 ? gn.title.slice(0, 8) + "…" : gn.title;
      ctx.font = `${isActive || isHover ? "600" : "500"} 10.5px -apple-system, sans-serif`;
      ctx.fillStyle = isActive || isHover ? textCol : mutedCol;
      ctx.textAlign = "center";
      ctx.fillText(shortTitle, gn.x, gn.y + gn.radius + 13);
    });
  }

  function initGraphInteractions() {
    const canvas = document.getElementById("graphCanvas");
    if (!canvas) return;

    function hitTest(evt) {
      const rect = canvas.getBoundingClientRect();
      const mx = evt.clientX - rect.left;
      const my = evt.clientY - rect.top;
      return graphNodes.find((gn) => Math.hypot(gn.x - mx, gn.y - my) <= 14) || null;
    }

    canvas.addEventListener("mousemove", (evt) => {
      const hit = hitTest(evt);
      const nextId = hit ? hit.id : null;
      if (nextId !== hoveredNodeId) {
        hoveredNodeId = nextId;
        drawGraph();
      }
    });

    canvas.addEventListener("mouseleave", () => {
      if (hoveredNodeId) {
        hoveredNodeId = null;
        drawGraph();
      }
    });

    canvas.addEventListener("click", (evt) => {
      const hit = hitTest(evt);
      if (hit) openNote(hit.id);
    });

    document.getElementById("btnGraphScope")?.addEventListener("click", (e) => {
      graphGlobalMode = !graphGlobalMode;
      e.target.textContent = graphGlobalMode ? "局部视图" : "全局视图";
      drawGraph();
    });
  }

  // Note Editor (Create / Edit)
  function startNewNote(presetTitle = "") {
    editingNoteId = null;
    document.getElementById("editorHeading").textContent = "新建常青笔记";
    document.getElementById("editTitle").value = presetTitle;
    document.getElementById("editStage").value = "seedling";
    document.getElementById("editTags").value = "";
    document.getElementById("editSummary").value = "";
    document.getElementById("editFormula").value = "";
    document.getElementById("editBody").value = presetTitle
      ? `## 核心思考\n围绕 **${presetTitle}** 记录你的理解，可用 [[欢迎来到 Jing 的数字花园]] 或 [[自旋电子学核心知识图谱]] 建立关联。\n`
      : "";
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

    if (!title) return showToast("请填写笔记标题");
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
      showToast("新笔记已种入数字花园！");
    }
  }

  // Command Palette (Ctrl/Cmd + K)
  function openCmdPalette() {
    document.getElementById("cmdModal")?.classList.remove("hidden");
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

    let html = matchedNotes
      .map(
        (n) => `
        <button type="button" class="cmd-item" data-cmd-note="${n.id}">
          <span>${STAGE_META[n.stage]?.icon || "📄"} <strong>${escapeHtml(n.title)}</strong></span>
          <span style="font-size:11.5px; color:var(--text-muted);">${escapeHtml((n.tags || []).slice(0, 2).join(" · "))}</span>
        </button>`
      )
      .join("");

    html += `
      <button type="button" class="cmd-item" data-cmd-action="toolkit">
        <span>🧰 <strong>打开科研微工具箱</strong>（物理单位互转 / 自旋速算 / 番茄钟）</span>
        <span style="font-size:11.5px; color:var(--accent);">工具</span>
      </button>
      <button type="button" class="cmd-item" data-cmd-action="new">
        <span>＋ <strong>新建常青笔记</strong></span>
        <span style="font-size:11.5px; color:var(--accent);">创作</span>
      </button>`;

    box.innerHTML = html;
    box.querySelectorAll("[data-cmd-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeCmdPalette();
        openNote(btn.dataset.cmdNote);
      });
    });
    box.querySelectorAll("[data-cmd-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeCmdPalette();
        if (btn.dataset.cmdAction === "toolkit") showView("toolkit");
        if (btn.dataset.cmdAction === "new") startNewNote();
      });
    });
  }

  // Toolkit Logic (Physics Unit Converter + Spin Calc + Pomodoro)
  function initToolkit() {
    const elMev = document.getElementById("convMev");
    const elK = document.getElementById("convK");
    const elThz = document.getElementById("convThz");
    const elUm = document.getElementById("convUm");
    const elTesla = document.getElementById("convTesla");
    const elCm = document.getElementById("convCm");

    function updateFromMev(mev, skipId) {
      if (!Number.isFinite(mev) || mev <= 0) return;
      const k = mev * 11.60452;
      const thz = mev * 0.241799;
      const um = 1239.842 / mev;
      const tesla = mev / 0.115768; // g=2 Zeeman: g*mu_B = 0.115768 meV/T
      const cm = mev * 8.06554;

      if (skipId !== "convMev") elMev.value = mev.toPrecision(5);
      if (skipId !== "convK") elK.value = k.toPrecision(5);
      if (skipId !== "convThz") elThz.value = thz.toPrecision(5);
      if (skipId !== "convUm") elUm.value = um.toPrecision(5);
      if (skipId !== "convTesla") elTesla.value = tesla.toPrecision(5);
      if (skipId !== "convCm") elCm.value = cm.toPrecision(5);
    }

    elMev?.addEventListener("input", () => updateFromMev(parseFloat(elMev.value), "convMev"));
    elK?.addEventListener("input", () => updateFromMev(parseFloat(elK.value) / 11.60452, "convK"));
    elThz?.addEventListener("input", () => updateFromMev(parseFloat(elThz.value) / 0.241799, "convThz"));
    elUm?.addEventListener("input", () => updateFromMev(1239.842 / parseFloat(elUm.value), "convUm"));
    elTesla?.addEventListener("input", () => updateFromMev(parseFloat(elTesla.value) * 0.115768, "convTesla"));
    elCm?.addEventListener("input", () => updateFromMev(parseFloat(elCm.value) / 8.06554, "convCm"));

    // Spin Calc
    const pSlider = document.getElementById("tkPSlider");
    const bSlider = document.getElementById("tkBSlider");
    function updateSpinCalc() {
      const p = parseFloat(pSlider.value);
      const b = parseFloat(bSlider.value);
      document.getElementById("tkPVal").textContent = p.toFixed(2);
      document.getElementById("tkBVal").textContent = `${b.toFixed(1)} T`;
      const tmr = ((2 * p * p) / (1 - p * p)) * 100;
      const freq = 28.025 * b;
      document.getElementById("tkTmrOut").textContent = `${tmr.toFixed(1)}%`;
      document.getElementById("tkFreqOut").textContent = `${freq.toFixed(1)} GHz`;
    }
    pSlider?.addEventListener("input", updateSpinCalc);
    bSlider?.addEventListener("input", updateSpinCalc);
    updateSpinCalc();

    // Pomodoro
    let pomoSeconds = 25 * 60;
    let pomoTimer = null;
    const disp = document.getElementById("pomoDisplay");
    const btnToggle = document.getElementById("btnPomoToggle");

    function renderPomo() {
      const m = String(Math.floor(pomoSeconds / 60)).padStart(2, "0");
      const s = String(pomoSeconds % 60).padStart(2, "0");
      if (disp) disp.textContent = `${m}:${s}`;
    }

    btnToggle?.addEventListener("click", () => {
      if (pomoTimer) {
        clearInterval(pomoTimer);
        pomoTimer = null;
        btnToggle.textContent = "继续专注";
      } else {
        btnToggle.textContent = "暂停";
        pomoTimer = setInterval(() => {
          if (pomoSeconds > 0) {
            pomoSeconds--;
            renderPomo();
          } else {
            clearInterval(pomoTimer);
            pomoTimer = null;
            btnToggle.textContent = "开始专注";
            showToast("🎉 25 分钟专注完成，休息一下吧！");
          }
        }, 1000);
      }
    });

    document.getElementById("btnPomoReset")?.addEventListener("click", () => {
      clearInterval(pomoTimer);
      pomoTimer = null;
      pomoSeconds = 25 * 60;
      btnToggle.textContent = "开始专注";
      renderPomo();
    });
  }

  function exportGardenMarkdown() {
    const out = [
      "# jing-work.studio — 数字花园全量备份",
      `导出时间：${new Date().toLocaleString("zh-CN")}`,
      ""
    ];
    notes.forEach((n) => {
      out.push(`---`);
      out.push(`# ${n.title}`);
      out.push(`> 状态：${STAGE_META[n.stage]?.label || n.stage} | 标签：${(n.tags || []).join(", ")} | 更新：${n.updatedAt}`);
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

  // Bootstrap
  document.addEventListener("DOMContentLoaded", () => {
    // Theme
    const root = document.documentElement;
    const btnTheme = document.getElementById("btnTheme");
    function applyTheme(t) {
      root.setAttribute("data-theme", t);
      localStorage.setItem(THEME_KEY, t);
      if (btnTheme) btnTheme.textContent = t === "dark" ? "☀️" : "🌙";
      drawGraph();
    }
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
    btnTheme?.addEventListener("click", () => {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });

    // Stage filters
    document.querySelectorAll("#stageFilters .stage-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#stageFilters .stage-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        stageFilter = pill.dataset.stage;
        renderExplorer();
      });
    });

    // Topbar & Sidebar controls
    document.getElementById("brandHome")?.addEventListener("click", (e) => {
      e.preventDefault();
      openNote(notes[0].id);
    });
    document.getElementById("btnNewNote")?.addEventListener("click", () => startNewNote());
    document.getElementById("btnSaveNote")?.addEventListener("click", handleSaveNote);
    document.getElementById("btnCancelEdit")?.addEventListener("click", () => showView("read"));
    document.getElementById("btnToggleToolkit")?.addEventListener("click", () => {
      const isOpen = !document.getElementById("toolkitView").classList.contains("hidden");
      showView(isOpen ? "read" : "toolkit");
    });
    document.getElementById("btnCloseToolkit")?.addEventListener("click", () => showView("read"));
    document.getElementById("btnExportGarden")?.addEventListener("click", exportGardenMarkdown);
    document.getElementById("btnResetGarden")?.addEventListener("click", () => {
      if (confirm("确定重置为默认示例数字花园吗？（自定义笔记将被清除）")) {
        notes = JSON.parse(JSON.stringify(SEED_NOTES));
        saveNotes();
        openNote(notes[0].id);
        showToast("已恢复默认示例数字花园");
      }
    });
    document.getElementById("btnMobileNav")?.addEventListener("click", () => {
      document.getElementById("leftSidebar")?.classList.toggle("mobile-open");
    });

    // Command Palette
    document.getElementById("btnOpenSearch")?.addEventListener("click", openCmdPalette);
    document.getElementById("cmdInput")?.addEventListener("input", (e) => renderCmdResults(e.target.value));
    document.getElementById("cmdModal")?.addEventListener("click", (e) => {
      if (e.target.id === "cmdModal") closeCmdPalette();
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
      } else if (e.key === "Escape") {
        closeCmdPalette();
        hidePopover();
      }
    });

    initGraphInteractions();
    initToolkit();
    window.addEventListener("resize", drawGraph);
    renderActiveNote();
  });
})();
