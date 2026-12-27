(() => {
  const STORAGE_KEY = 'studydock_m3e_data_v1';

  const SVG_GROWTH = `
    <div class="svg-wrap">
      <svg viewBox="0 0 680 310" width="100%" role="img" aria-label="常见函数增长阶对比">
        <line x1="60" y1="255" x2="640" y2="255" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5"/>
        <line x1="60" y1="24" x2="60" y2="255" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5"/>
        <line x1="60" y1="195" x2="640" y2="195" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="4 4"/>
        <line x1="60" y1="135" x2="640" y2="135" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="4 4"/>
        <line x1="60" y1="75" x2="640" y2="75" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="4 4"/>
        <path d="M 80 250 Q 170 226, 330 220 T 535 215" fill="none" stroke="#6B7280" stroke-width="2.5"/>
        <text x="546" y="220" font-size="13" font-weight="700" fill="currentColor">(ln x)ᵞ</text>
        <path d="M 80 250 Q 240 222, 390 190 T 535 155" fill="none" stroke="#475569" stroke-width="2.6"/>
        <text x="546" y="160" font-size="13" font-weight="700" fill="currentColor">xᵃ ≪ xᵇ</text>
        <path d="M 80 248 Q 250 240, 360 176 T 485 80" fill="none" stroke="#2B50D8" stroke-width="3"/>
        <text x="496" y="84" font-size="13" font-weight="700" fill="#2B50D8">cˣ ≪ dˣ</text>
        <path d="M 80 248 Q 220 244, 295 168 T 385 44" fill="none" stroke="#6741D9" stroke-width="3"/>
        <text x="396" y="48" font-size="13" font-weight="700" fill="#6741D9">n! 阶乘</text>
        <path d="M 80 246 Q 175 240, 225 148 T 276 34" fill="none" stroke="#BA1A1A" stroke-width="3.2"/>
        <text x="286" y="39" font-size="14" font-weight="800" fill="#BA1A1A">xˣ 最快</text>
        <text x="350" y="290" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">x → +∞：(ln x)ᵞ ≪ xᵃ ≪ xᵇ ≪ cˣ ≪ dˣ ≪ n! ≪ xˣ（0&lt;a&lt;b, 1&lt;c&lt;d）</text>
      </svg>
    </div>`;

  const SVG_DISCONT = `
    <div class="svg-wrap">
      <svg viewBox="0 0 680 380" width="100%" role="img" aria-label="四类间断点图像">
        <g transform="translate(8,8)">
          <text x="0" y="16" font-size="14" font-weight="800" fill="#2B50D8">① 可去间断点（第一类）</text>
          <text x="0" y="34" font-size="12" fill="currentColor" opacity="0.72">f(x) = sin x / x（x = 0，极限=1）</text>
          <line x1="16" y1="136" x2="300" y2="136" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="158" y1="48" x2="158" y2="158" stroke="currentColor" stroke-opacity="0.45"/>
          <path d="M 26 132 C 66 146, 106 76, 158 72 C 210 76, 250 146, 290 132" fill="none" stroke="#2B50D8" stroke-width="2.6"/>
          <circle cx="158" cy="72" r="5" fill="#FFFFFF" stroke="#BA1A1A" stroke-width="2.4"/>
        </g>
        <g transform="translate(350,8)">
          <text x="0" y="16" font-size="14" font-weight="800" fill="#2B50D8">② 跳跃间断点（第一类）</text>
          <text x="0" y="34" font-size="12" fill="currentColor" opacity="0.72">左右极限存在但不相等 f(0⁻) ≠ f(0⁺)</text>
          <line x1="16" y1="136" x2="300" y2="136" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="158" y1="48" x2="158" y2="158" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="40" y1="148" x2="158" y2="104" stroke="#2B50D8" stroke-width="2.6"/>
          <circle cx="158" cy="104" r="4.5" fill="#FFFFFF" stroke="#BA1A1A" stroke-width="2.4"/>
          <line x1="158" y1="68" x2="288" y2="120" stroke="#2B50D8" stroke-width="2.6"/>
          <circle cx="158" cy="68" r="4.5" fill="#2B50D8"/>
        </g>
        <line x1="8" y1="188" x2="672" y2="188" stroke="currentColor" stroke-opacity="0.14"/>
        <g transform="translate(8,204)">
          <text x="0" y="16" font-size="14" font-weight="800" fill="#BA1A1A">③ 无穷间断点（第二类）</text>
          <text x="0" y="34" font-size="12" fill="currentColor" opacity="0.72">f(x) = 1 / (x − 3)²（x = 3 → +∞）</text>
          <line x1="16" y1="146" x2="300" y2="146" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="82" y1="48" x2="82" y2="164" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="184" y1="48" x2="184" y2="160" stroke="#BA1A1A" stroke-dasharray="5 4"/>
          <path d="M 30 142 Q 154 140, 168 106 T 177 50" fill="none" stroke="#2B50D8" stroke-width="2.6"/>
          <path d="M 191 50 Q 198 106, 216 134 T 295 142" fill="none" stroke="#2B50D8" stroke-width="2.6"/>
        </g>
        <g transform="translate(350,204)">
          <text x="0" y="16" font-size="14" font-weight="800" fill="#BA1A1A">④ 振荡间断点（第二类）</text>
          <text x="0" y="34" font-size="12" fill="currentColor" opacity="0.72">f(x) = sin(1/x)（x = 0 无限振荡）</text>
          <line x1="16" y1="108" x2="300" y2="108" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="158" y1="48" x2="158" y2="164" stroke="currentColor" stroke-opacity="0.45"/>
          <path d="M 30 120 Q 60 76, 86 108 T 118 108 T 134 108 L 140 70 L 145 144 L 149 70 L 152 144 L 155 72" fill="none" stroke="#2B50D8" stroke-width="2.1"/>
          <path d="M 162 72 L 165 144 L 168 70 L 172 144 L 176 70 L 182 108 Q 198 76, 218 108 T 288 94" fill="none" stroke="#2B50D8" stroke-width="2.1"/>
        </g>
      </svg>
    </div>`;

  const DEFAULT_DATA = {
    activeSubjectId: 'subj-math',
    activeChapterId: 'chap-limits',
    subjects: [
      {
        id: 'subj-math',
        name: '高等数学 A1',
        emoji: '∫',
        subtitle: '期末 20 考点体系 · 手写笔记勘误与重构',
        chapters: [
          {
            id: 'chap-limits',
            name: '极限与连续',
            tag: '期末考点 1–6 & 13',
            cards: [
              {
                id: 'c-errata',
                type: 'errata',
                wide: true,
                mastered: false,
                badge: '手写笔记 8 处勘误',
                title: '先修掉这 8 处公式硬伤与漏写 lim 习惯',
                isHtml: true,
                content: `
                  <div class="err-row"><span class="err-loc">P1 中右</span><div>换元 t=1/x 后仍写 <span class="wrong">lim(x→∞) sin t/(eᵗ−1)</span></div><div>变量已换为 t，须改写为 <span class="right">lim(t→0) sin t/(eᵗ−1) = 1</span></div></div>
                  <div class="err-row"><span class="err-loc">P1 中左</span><div><span class="wrong">lim(x→2) sin 3x / (1 − cos x)</span> 误当 0/0 型</div><div>非未定式，直接代入得 <span class="right">sin 6 / (1 − cos 2)</span></div></div>
                  <div class="err-row"><span class="err-loc">P2 左上</span><div>「当 α→0 时成立，<span class="wrong">α 为任何数</span>」</div><div>应为 <span class="right">α(x) 为任意无穷小量（即 α(x) → 0）</span></div></div>
                  <div class="err-row"><span class="err-loc">P2 左上</span><div>幂函数等价误写为 <span class="wrong">(1+α)^β − 1 ∼ β^α</span></div><div>是乘积不是幂！正解：<span class="right">(1+α)^β − 1 ∼ βα</span></div></div>
                  <div class="err-row"><span class="err-loc">P2 底部</span><div>指数抓大头写 <span class="wrong">x → ∞</span>（含 −∞ 时不成立）</div><div>必须明确写为 <span class="right">x → +∞</span>（或数列 n → ∞）</div></div>
                  <div class="err-row"><span class="err-loc">P3 中部</span><div><span class="wrong">lim(x→∞)(1+1/n)ⁿ=e</span> 且 <span class="wrong">cos x−1 = −x²/2</span></div><div>变量统一为 <span class="right">n→∞</span>；等价无穷小用波浪号 <span class="right">∼</span></div></div>
                  <div class="err-row"><span class="err-loc">P3 底部</span><div>概念硬伤：「<span class="wrong">间断点……无法求 lim</span>」</div><div><span class="right">间断点 = 不连续的点</span>，第一类间断点左右极限都存在！</div></div>
                  <div class="err-row"><span class="err-loc">P1–P3</span><div>中间步骤普遍漏写 <span class="wrong">lim</span>（把常数写成含 x 的式子）</div><div>只要式子里还有变量，每一步都必须带 <span class="right">lim</span></div></div>
                `
              },
              {
                id: 'c-inf',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 1',
                title: '等价无穷小替换完整表与加减避坑',
                isHtml: true,
                content: `
                  <p>求 0/0 型标准组合拳：<strong>先等价替换乘除因子，再对剩余加减部分用洛必达</strong>。</p>
                  <div class="formula-grid">
                    <div class="formula-chip">sin α ∼ tan α ∼ arcsin α ∼ arctan α ∼ α<small>一阶三角与反三角</small></div>
                    <div class="formula-chip">1 − cos α ∼ (1/2)α²<small>cos α − 1 ∼ −(1/2)α²</small></div>
                    <div class="formula-chip">ln(1+α) ∼ α · eᵅ − 1 ∼ α<small>自然底指对数</small></div>
                    <div class="formula-chip">aᵅ − 1 ∼ α ln a · logₐ(1+α) ∼ α/ln a<small>一般底（补充）</small></div>
                    <div class="formula-chip">(1+α)^β − 1 ∼ βα<small>修正原笔记 β^α 笔误</small></div>
                    <div class="formula-chip">α−sin α ∼ α³/6 · tan α−sin α ∼ α³/2<small>三阶进阶防抵消</small></div>
                  </div>
                `
              },
              {
                id: 'c-varint',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 2 · 新增',
                title: '变上限积分求导 + 洛必达法则求极限',
                isHtml: true,
                content: `
                  <p>看到分子含定积分且上下限趋于相等，立刻确认 0/0 型后直接洛必达：</p>
                  <div class="eq-box">[ ∫(φ(x) → ψ(x)) f(t) dt ]' = f(ψ(x))·ψ'(x) − f(φ(x))·φ'(x)</div>
                  <p><strong>经典例题：</strong>求 lim(x→0⁺) [ ∫(0→x²) sin(√t) dt ] / x³</p>
                  <div class="eq-box">= lim(x→0⁺) [ sin(x) · 2x ] / (3x²) = lim(x→0⁺) 2x² / (3x²) = 2/3</div>
                  <p><strong>防坑：</strong>被积函数若含 x 须先提出来；复合上限别漏乘 ψ'(x)！</p>
                `
              },
              {
                id: 'c-growth',
                type: 'core',
                wide: true,
                mastered: false,
                badge: '抓大头 + 无穷陷阱',
                title: 'x → +∞ 增长阶图谱与根式正负无穷陷阱',
                isHtml: true,
                content: `
                  <p>「抓大头」核心是同除增长最快项，但必须看清趋向方向：√(x²) = |x|，当 x → −∞ 时提出 x 要带负号（lim(x→−∞) x/√(x²+1) = −1）。</p>
                  ${SVG_GROWTH}
                `
              },
              {
                id: 'c-sec',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 3',
                title: '第二重要极限与 1^∞ 型三步速算',
                isHtml: true,
                content: `
                  <div class="eq-box">lim(x→0) (1+x)^(1/x) = e  |  lim(n→∞) (1+1/n)ⁿ = e</div>
                  <p><strong>1^∞ 型通解公式（推荐）：</strong>若 lim u(x)=1 且 lim v(x)=∞，则：</p>
                  <div class="eq-box">lim u(x)^v(x) = exp( lim [u(x) − 1] · v(x) )</div>
                  <p>验算 P3：lim(x→0) (cos x)^(1/x²) = exp( lim (cos x − 1)/x² ) = e^(−1/2)。</p>
                `
              },
              {
                id: 'c-lhopital',
                type: 'warn',
                wide: false,
                mastered: false,
                badge: '洛必达前提 + 求导补全',
                title: '洛必达何时失效？顺手补全商法则与链式法则',
                isHtml: true,
                content: `
                  <p><strong>失效反例：</strong>lim(x→∞) (x + sin x)/x = 1，但求导后得 1 + cos x 振荡不存在——导数之比不存在 ≠ 原极限不存在！</p>
                  <div class="formula-grid">
                    <div class="formula-chip">(u/v)' = (u'v − uv') / v²<small>商的求导法则（补充）</small></div>
                    <div class="formula-chip">[f(g(x))]' = f'(g(x))·g'(x)<small>复合函数链式法则（补充）</small></div>
                    <div class="formula-chip">(sec x)' = sec x tan x<small>(cot x)' = −csc²x</small></div>
                    <div class="formula-chip">(arccos x)' = −1/√(1−x²)<small>(logₐx)' = 1/(x ln a)</small></div>
                  </div>
                `
              },
              {
                id: 'c-discont',
                type: 'core',
                wide: true,
                mastered: false,
                badge: '连续与间断点 · 纠偏',
                title: '四类间断点图像对照（升级你 P3 底部手绘草图）',
                isHtml: true,
                content: `
                  <p>判断间断点只看一件事：<strong>左右极限是否都存在且为有限值</strong>。都存在归第一类（可去、跳跃），至少一侧不存在归第二类（无穷、振荡）。</p>
                  ${SVG_DISCONT}
                `
              },
              {
                id: 'c-piecewise',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 4 · 新增',
                title: '分段函数连续求待定参数套路',
                isHtml: true,
                content: `
                  <p>在分段点 x₀ 处列等式：<strong>左极限 f(x₀⁻) = 右极限 f(x₀⁺) = 函数值 f(x₀)</strong>。</p>
                  <div class="eq-box">f(x) = { sin(ax)/x (x&lt;0) ; b (x=0) ; e^(2x)+1 (x&gt;0) }</div>
                  <p>左极限 = a，右极限 = 2，函数值 = b ⇒ 连续必有 <strong>a = 2, b = 2</strong>。</p>
                `
              },
              {
                id: 'c-zero',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 13 · 证明模板',
                title: '闭区间零点定理证方程有根三步法',
                isHtml: true,
                content: `
                  <ol>
                    <li><strong>构造辅助函数：</strong>移项写成 F(x) = 0；</li>
                    <li><strong>验证两条件：</strong>F(x) 在 [a, b] 连续，且 F(a)·F(b) &lt; 0；</li>
                    <li><strong>下结论：</strong>至少存在 ξ ∈ (a, b) 使 F(ξ) = 0；若证「唯一根」，补证 F'(x) 恒正或恒负即可。</li>
                  </ol>
                `
              },
              {
                id: 'c-bridge',
                type: 'exam',
                wide: true,
                mastered: false,
                badge: '期末考点 5 & 6 · 衔接',
                title: '导数定义极限变形秒杀式 & 可导与连续关系',
                isHtml: true,
                content: `
                  <div class="eq-box">若 f(x) 在 x₀ 可导：lim(h→0) [ f(x₀ + ah) − f(x₀ + bh) ] / (ch) = [(a − b) / c] · f'(x₀)</div>
                  <p><strong>可导必连续，连续不一定可导：</strong>经典反例 f(x) = |x| 在 x = 0 连续但左导 −1 ≠ 右导 +1 不可导。若题目给分段函数在 x₀ <strong>可导</strong>，记得列两组方程：先用连续，再用左导 = 右导！</p>
                `
              }
            ]
          },
          {
            id: 'chap-deriv',
            name: '导数与微分',
            tag: '期末考点 7–10',
            cards: [
              {
                id: 'c-d-chain',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 7 & 8',
                title: '复合函数二阶导 & 三角函数 n 阶导周期',
                isHtml: true,
                content: `
                  <div class="eq-box">[ sin(ax+b) ]⁽ⁿ⁾ = aⁿ · sin(ax + b + nπ/2)<br>[ cos(ax+b) ]⁽ⁿ⁾ = aⁿ · cos(ax + b + nπ/2)</div>
                  <p>求二阶导时切记：对 f'(g(x))·g'(x) 再求导要用<strong>乘法法则 + 链式法则</strong>，别漏掉外层再乘一次 g'(x)。</p>
                `
              },
              {
                id: 'c-d-param',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 9 & 10',
                title: '微分计算与参数方程切线方程',
                isHtml: true,
                content: `
                  <div class="eq-box">dy = f'(x) dx  |  参数方程：dy/dx = y'(t) / x'(t)</div>
                  <p>求曲线在 t = t₀ 处的切线：先代入 t₀ 得切点 (x₀, y₀)，再算斜率 k = y'(t₀)/x'(t₀)，套点斜式 y − y₀ = k(x − x₀)。</p>
                `
              }
            ]
          },
          {
            id: 'chap-mvt',
            name: '中值定理与积分',
            tag: '期末考点 11–18',
            cards: [
              {
                id: 'c-mvt-lag',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 11–14',
                title: '拉格朗日中值定理、单调证不等式与凹凸拐点',
                isHtml: true,
                content: `
                  <div class="eq-box">f(b) − f(a) = f'(ξ)(b − a)，ξ ∈ (a, b)</div>
                  <p><strong>凹凸性与拐点：</strong>f''(x) &gt; 0 凹（向上弯），f''(x) &lt; 0 凸；拐点是<strong>二阶导变号</strong>的点 (x₀, f(x₀))，别漏写纵坐标！</p>
                `
              },
              {
                id: 'c-int-parts',
                type: 'exam',
                wide: false,
                mastered: false,
                badge: '期末考点 15–18',
                title: '分部积分口诀、对称区间奇偶性与旋转体体积',
                isHtml: true,
                content: `
                  <div class="eq-box">∫ u dv = uv − ∫ v du （凑微分顺序：反对幂指三，靠后者先凑 d）</div>
                  <p><strong>对称区间 [−a, a]：</strong>奇函数积分为 0，偶函数 = 2∫(0→a)。绕 x 轴旋转体积 V = π ∫ y² dx。</p>
                `
              }
            ]
          },
          {
            id: 'chap-ode',
            name: '微分方程',
            tag: '期末考点 19–20',
            cards: [
              {
                id: 'c-ode-2nd',
                type: 'exam',
                wide: true,
                mastered: false,
                badge: '期末考点 19 & 20',
                title: '二阶常系数齐次线性微分方程通解（y\'\' + py\' + qy = 0）',
                isHtml: true,
                content: `
                  <p>写出特征方程 r² + pr + q = 0，按判别式 Δ = p² − 4q 分三种情况直接写通解：</p>
                  <div class="formula-grid">
                    <div class="formula-chip">Δ &gt; 0：y = C₁e^(r₁x) + C₂e^(r₂x)<small>两个不同实根</small></div>
                    <div class="formula-chip">Δ = 0：y = (C₁ + C₂x)e^(rx)<small>二重实根 r = −p/2</small></div>
                    <div class="formula-chip">Δ &lt; 0：y = e^(αx)(C₁cos βx + C₂sin βx)<small>共轭复根 α ± βi</small></div>
                  </div>
                `
              }
            ]
          }
        ]
      },
      {
        id: 'subj-la',
        name: '线性代数',
        emoji: '⊞',
        subtitle: '你可以随时点击底部悬浮 Dock 添加或修改任意学科与章节',
        chapters: [
          {
            id: 'chap-det',
            name: '行列式与矩阵',
            tag: '示例章节',
            cards: [
              {
                id: 'c-la-1',
                type: 'core',
                wide: true,
                mastered: false,
                badge: '自定义示例',
                title: '点击右下角悬浮「+」按钮即可新增笔记卡片',
                isHtml: false,
                content: '这只是示例学科。你可以在底部 Google 相册风格悬浮 Dock 中点击「管理/章节」自由新增、重命名或删除学科与章节；所有修改会自动保存在浏览器本地，也能随时点击设置中的「备份」导出 JSON 用于 GitHub Pages 备份。'
              }
            ]
          }
        ]
      }
    ]
  };

  // =========================================================
  // State Management (Safe localStorage)
  // =========================================================
  let state = loadState();
  let currentFilter = 'all';
  let searchQuery = '';
  let sheetMode = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.subjects) && parsed.subjects.length) {
          return parsed;
        }
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { alert("本机存储不足，此次修改未保存。请先导出 JSON。") }
  }

  function getActiveSubject() {
    let s = state.subjects.find(x => x.id === state.activeSubjectId);
    if (!s) {
      s = state.subjects[0];
      state.activeSubjectId = s.id;
    }
    return s;
  }

  function getActiveChapter() {
    const subj = getActiveSubject();
    let c = subj.chapters.find(x => x.id === state.activeChapterId);
    if (!c) {
      c = subj.chapters[0];
      state.activeChapterId = c ? c.id : null;
    }
    return c;
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPlainText(text) {
    const lines = escHtml(text).split('\n');
    return lines.map(l => {
      if (l.trim().startsWith('$$') && l.trim().endsWith('$$')) {
        return `<div class="eq-box">${l.trim().slice(2, -2)}</div>`;
      }
      return l.trim() ? `<p>${l}</p>` : '';
    }).join('');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2300);
  }

  // =========================================================
  // Render Functions
  // =========================================================
  function renderAll() {
    renderHero();
    renderChapterRail();
    const activeChip=document.querySelector("#chapterRail .active");
    if(activeChip){
      const rail=activeChip.parentElement;
      const offset=activeChip.getBoundingClientRect().left-rail.getBoundingClientRect().left;
      if(offset<0 || offset+activeChip.offsetWidth>rail.clientWidth) rail.scrollLeft+=offset-8;
    }
    renderCards();
    renderDock();
    if (sheetMode) renderDockSheet();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderHero() {
    const subj = getActiveSubject();
    const chap = getActiveChapter();
    const cards = chap ? chap.cards : [];
    const total = cards.length;
    const done = cards.filter(c => c.mastered).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById('heroCard').innerHTML = `
      <h1>${escHtml(subj.name)}</h1>
      <div class="mastery">
        <span>已掌握 ${done}/${total}</span>
        <div class="meter"><div style="width:${pct}%"></div></div>
      </div>`;
  }
  function renderChapterRail() {
    const subj = getActiveSubject();
    const chap = getActiveChapter();
    const rail = document.getElementById('chapterRail');
    rail.innerHTML = subj.chapters.map(c => `
      <button class="chap-chip ${chap && c.id === chap.id ? 'active' : ''}" data-action="select-chapter" data-id="${escHtml(c.id)}">
        <span>${escHtml(c.name)}</span>
        <span style="opacity:0.7;font-size:11.5px;">${c.cards.length}</span>
      </button>
    `).join('') + `
      <button class="chap-chip add-chip" data-action="open-add-chapter">
        <i data-lucide="plus" style="width:14px;height:14px;"></i><span>新建章节</span>
      </button>
    `;
  }

  function renderCards() {
    const chap = getActiveChapter();
    const grid = document.getElementById('cardsGrid');
    if (!chap || !chap.cards.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:6px;">当前章节还没有笔记卡片</p>
          <p style="margin-bottom:16px;">点击右下角的悬浮「+」按钮，马上记录第一条公式、错题或考点总结。</p>
          <button class="btn btn-primary" data-action="open-add-card"><i data-lucide="plus" style="width:16px;height:16px;"></i>新建笔记卡片</button>
        </div>`;
      return;
    }

    const q = searchQuery.trim().toLowerCase();
    const filtered = chap.cards.filter(c => {
      if (currentFilter !== 'all' && c.type !== currentFilter) return false;
      if (q) {
        const hay = `${c.title} ${c.badge || ''} ${c.content || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state"><p>没有匹配「${escHtml(searchQuery)}」或当前筛选条件的卡片。</p></div>`;
      return;
    }

    const badgeClassMap = {
      errata: 'badge-errata',
      exam: 'badge-exam',
      warn: 'badge-warn',
      core: 'badge-core'
    };

    grid.innerHTML = filtered.map(c => `
      <article class="note-card type-${escHtml(c.type)} ${c.wide ? 'wide' : ''} ${c.mastered ? 'mastered' : ''}">
        <div class="card-head">
          <div class="card-badges">
            <span class="badge ${badgeClassMap[c.type] || 'badge-core'}">${escHtml(c.badge || '知识点')}</span>
            ${c.mastered ? '<span class="badge badge-done">✓ 已掌握</span>' : ''}
          </div>
          <div class="card-tools">
            <button class="mini-btn ${c.mastered ? 'checked' : ''}" data-action="toggle-master" data-id="${escHtml(c.id)}" title="标记掌握/取消">
              <i data-lucide="check" style="width:15px;height:15px;"></i>
            </button>
            <button class="mini-btn" data-action="edit-card" data-id="${escHtml(c.id)}" title="编辑卡片">
              <i data-lucide="pencil" style="width:14px;height:14px;"></i>
            </button>
            <button class="mini-btn" data-action="share-card" data-id="${escHtml(c.id)}" title="分享此笔记" aria-label="分享此笔记"><i data-lucide="share-2" style="width:15px;height:15px;"></i></button>
            <button class="mini-btn" data-action="delete-card" data-id="${escHtml(c.id)}" title="删除卡片">
              <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
            </button>
          </div>
        </div>
        <h2 class="card-title">${escHtml(c.title)}</h2>
        <div class="card-body">${c.isHtml ? clean(c.content) : formatPlainText(c.content)}</div>
      </article>
    `).join('');
    renderMath(grid);
  }

  function renderDock() {
    const dock = document.getElementById('photosDock');
    dock.innerHTML = `
      <button class="dock-item ${sheetMode === 'subjects' ? 'active' : ''}" data-action="open-sheet" data-mode="subjects">
        <i data-lucide="book-open" style="width:18px;height:18px;"></i>
        <span>学科</span>
      </button>
      <button class="dock-item ${sheetMode === 'chapters' ? 'active' : ''}" data-action="open-sheet" data-mode="chapters">
        <i data-lucide="layers" style="width:18px;height:18px;"></i>
        <span>章节</span>
      </button>
      <button class="dock-item ${sheetMode === 'settings' ? 'active' : ''}" data-action="open-sheet" data-mode="settings">
        <i data-lucide="settings" style="width:18px;height:18px;"></i>
        <span>设置</span>
      </button>
    `;
  }

  function renderDockSheet() {
    const subj = getActiveSubject();
    const chap = getActiveChapter();
    const titleEl = document.getElementById('sheetTitle');
    const actionsEl = document.getElementById('sheetHeaderActions');
    const list = document.getElementById('sheetList');

    const closeBtnHtml = `<button class="mini-btn" data-action="close-sheet" title="关闭"><i data-lucide="x" style="width:16px;height:16px;"></i></button>`;

    if (sheetMode === 'subjects') {
      titleEl.textContent = '学科切换与管理';
      actionsEl.innerHTML = `<button class="icon-btn primary" data-action="open-manage-subjects" style="height:32px;padding:0 12px;font-size:12.5px;">+ 新建学科</button>${closeBtnHtml}`;
      list.innerHTML = state.subjects.map(s => `
        <div class="sheet-row ${s.id === subj.id ? 'active' : ''}" data-action="select-subject" data-id="${escHtml(s.id)}">
          <div>
            <div style="font-weight:700;font-size:14.5px;">${escHtml(s.emoji || '📘')} ${escHtml(s.name)}</div>
            <div style="font-size:12px;opacity:0.75;">${s.chapters.length} 个章节</div>
          </div>
          <div style="display:flex;gap:4px;">
            <button class="mini-btn" data-action="edit-subject-form" data-id="${escHtml(s.id)}" title="修改学科"><i data-lucide="pencil" style="width:14px;height:14px;"></i></button>
            <button class="mini-btn" data-action="delete-subject" data-id="${escHtml(s.id)}" title="删除学科"><i data-lucide="trash-2" style="width:14px;height:14px;"></i></button>
          </div>
        </div>
      `).join('');
    } else if (sheetMode === 'chapters') {
      titleEl.textContent = `${subj.emoji || '📘'} ${subj.name} · 章节`;
      actionsEl.innerHTML = `<button class="icon-btn primary" data-action="open-add-chapter" style="height:32px;padding:0 12px;font-size:12.5px;">+ 新建章节</button>${closeBtnHtml}`;
      list.innerHTML = subj.chapters.map(c => `
        <div class="sheet-row ${chap && c.id === chap.id ? 'active' : ''}" data-action="select-chapter-close" data-id="${escHtml(c.id)}">
          <div>
            <div style="font-weight:700;font-size:14.5px;">${escHtml(c.name)}</div>
            <div style="font-size:12px;opacity:0.75;">${escHtml(c.tag || '自定义章节')} · ${c.cards.length} 张卡片</div>
          </div>
          <div style="display:flex;gap:4px;">
            <button class="mini-btn" data-action="edit-chapter" data-id="${escHtml(c.id)}" title="修改章节"><i data-lucide="pencil" style="width:14px;height:14px;"></i></button>
            <button class="mini-btn" data-action="delete-chapter" data-id="${escHtml(c.id)}" title="删除章节"><i data-lucide="trash-2" style="width:14px;height:14px;"></i></button>
          </div>
        </div>
      `).join('');
    } else if (sheetMode === 'settings') {
      const curSeed = document.documentElement.getAttribute('data-seed') || 'cobalt';
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      titleEl.textContent = '设置与扩展功能';
      actionsEl.innerHTML = closeBtnHtml;
      list.innerHTML = `
        <div class="sheet-row" style="cursor:default;">
          <div>
            <div style="font-weight:700;font-size:14px;">M3E 动态主题色与深浅色</div>
            <div style="font-size:12px;opacity:0.75;">即时切换配色方案</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="seed-switcher" style="background:var(--surface-lowest);">
              <button class="seed-btn ${curSeed === 'cobalt' ? 'active' : ''}" data-action="set-seed" data-seed="cobalt" style="background:#2B50D8;" title="蔚蓝"></button>
              <button class="seed-btn ${curSeed === 'violet' ? 'active' : ''}" data-action="set-seed" data-seed="violet" style="background:#6741D9;" title="丁香"></button>
              <button class="seed-btn ${curSeed === 'sage' ? 'active' : ''}" data-action="set-seed" data-seed="sage" style="background:#1B6D4E;" title="森绿"></button>
              <button class="seed-btn ${curSeed === 'rose' ? 'active' : ''}" data-action="set-seed" data-seed="rose" style="background:#B8335B;" title="莓红"></button>
            </div>
            <button class="icon-btn square" data-action="toggle-theme" style="background:var(--surface-lowest);" title="切换深浅色">
              <i data-lucide="${isDark ? 'sun' : 'moon'}" style="width:16px;height:16px;"></i>
            </button>
          </div>
        </div>
        <button class="sheet-row file-action" data-action="share-chapter"><i data-lucide="share-2"></i><span>分享当前章节</span></button>
        <button class="sheet-row file-action" data-action="receive-link"><i data-lucide="link"></i><span>从夸克链接导入</span></button>
        <div class="sheet-row" data-action="open-import-html">
          <div style="display:flex;align-items:center;gap:12px;">
            <i data-lucide="file-up" style="width:18px;height:18px;color:var(--primary);"></i>
            <div>
              <div style="font-weight:700;font-size:14px;">导入 AI 生成的 HTML 笔记</div>
              <div style="font-size:12px;opacity:0.75;">拖入 .html 文件或粘贴代码，自动归入对应学科与章节</div>
            </div>
          </div>
          <i data-lucide="chevron-right" style="width:16px;height:16px;opacity:0.5;"></i>
        </div>
        <div class="sheet-row" data-action="open-backup">
          <div style="display:flex;align-items:center;gap:12px;">
            <i data-lucide="download" style="width:18px;height:18px;color:var(--primary);"></i>
            <div>
              <div style="font-weight:700;font-size:14px;">备份与恢复</div>
              <div style="font-size:12px;opacity:0.75;">导出本地笔记备份或恢复默认内容</div>
            </div>
          </div>
          <i data-lucide="chevron-right" style="width:16px;height:16px;opacity:0.5;"></i>
        </div>
      `;
    }
    if (window.lucide) window.lucide.createIcons();
  }

  function toggleSheet(mode) {
    if (mode === false || mode === null || sheetMode === mode) {
      sheetMode = null;
    } else {
      sheetMode = mode;
    }
    const el = document.getElementById('dockSheet');
    el.classList.toggle('open', Boolean(sheetMode));
    el.setAttribute('aria-hidden', String(!sheetMode));
    if (sheetMode) renderDockSheet();
    renderDock();
    if (window.lucide) window.lucide.createIcons();
  }

  // =========================================================
  // Modals (Card CRUD, Chapter CRUD, Subject CRUD, Backup)
  // =========================================================
  function openModal(html) {
    document.getElementById('modalDialog').innerHTML = html;
    document.getElementById('modalBackdrop').classList.add('open');
    if (window.lucide) window.lucide.createIcons();
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.remove('open');
  }

  function openCardModal(cardId = null) {
    const chap = getActiveChapter();
    if (!chap) {
      showToast('请先创建一个章节');
      return;
    }
    const existing = cardId ? chap.cards.find(c => c.id === cardId) : null;
    const plainContent = existing
      ? (existing.isHtml ? existing.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : existing.content)
      : '';

    openModal(`
      <h3 class="modal-title">${existing ? '编辑笔记卡片' : '新建笔记卡片'}</h3>
      <form id="cardForm" data-edit-id="${existing ? existing.id : ''}">
        <div class="field">
          <label>卡片标题</label>
          <input name="title" required placeholder="例如：泰勒展开常见 5 个公式" value="${escHtml(existing ? existing.title : '')}">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="field">
            <label>卡片类型</label>
            <select name="type">
              <option value="core" ${existing?.type === 'core' ? 'selected' : ''}>知识总结</option>
              <option value="exam" ${existing?.type === 'exam' ? 'selected' : ''}>期末考点</option>
              <option value="errata" ${existing?.type === 'errata' ? 'selected' : ''}>错题 / 勘误</option>
              <option value="warn" ${existing?.type === 'warn' ? 'selected' : ''}>易错警示</option>
            </select>
          </div>
          <div class="field">
            <label>角标标签</label>
            <input name="badge" placeholder="例如：期末考点 7" value="${escHtml(existing ? existing.badge : '笔记补充')}">
          </div>
        </div>
        <div class="field">
          <label>内容（单行用 $$公式$$ 可自动渲染为高亮公式块）</label>
          <div class="sym-bar">
            ${['lim', '→', '∞', '∼', '∫', '√', '≠', '≤', '≥', 'α', 'β', 'ξ', 'π', '$$  $$'].map(s =>
              `<button type="button" class="sym-btn" data-insert="${escHtml(s)}">${escHtml(s)}</button>`
            ).join('')}
          </div>
          <textarea name="content" id="cardTextarea" required placeholder="输入推导过程、知识点或 $$lim(x→0) sin x / x = 1$$">${escHtml(plainContent)}</textarea>
        </div>
        <div class="field" style="display:flex;align-items:center;gap:8px;">
          <input type="checkbox" id="chkWide" name="wide" style="width:auto;" ${existing?.wide ? 'checked' : ''}>
          <label for="chkWide" style="margin:0;cursor:pointer;">宽卡片显示（横跨两列，适合长公式或对照）</label>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-tonal" data-action="close-modal">取消</button>
          <button type="submit" class="btn btn-primary">保存卡片</button>
        </div>
      </form>
    `);

    document.querySelectorAll('.sym-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const ta = document.getElementById('cardTextarea');
        const ins = btn.getAttribute('data-insert');
        const start = ta.selectionStart || 0;
        const end = ta.selectionEnd || 0;
        ta.value = ta.value.slice(0, start) + ins + ta.value.slice(end);
        ta.focus();
      });
    });

    document.getElementById('cardForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const editId = e.target.getAttribute('data-edit-id');
      const payload = {
        id: editId || uid('card'),
        title: fd.get('title').trim(),
        type: fd.get('type'),
        badge: fd.get('badge').trim() || '知识点',
        content: fd.get('content').trim(),
        wide: fd.get('wide') === 'on',
        isHtml: false,
        mastered: existing ? existing.mastered : false
      };
      if (editId) {
        const idx = chap.cards.findIndex(c => c.id === editId);
        if (idx >= 0) chap.cards[idx] = payload;
        showToast('卡片已更新');
      } else {
        chap.cards.unshift(payload);
        showToast('已添加新卡片');
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  function openChapterModal(chapId = null) {
    const subj = getActiveSubject();
    const existing = chapId ? subj.chapters.find(c => c.id === chapId) : null;
    openModal(`
      <h3 class="modal-title">${existing ? '修改章节' : `在「${escHtml(subj.name)}」新建章节`}</h3>
      <form id="chapterForm">
        <div class="field">
          <label>章节名称</label>
          <input name="name" required placeholder="例如：不定积分与定积分" value="${escHtml(existing ? existing.name : '')}">
        </div>
        <div class="field">
          <label>副标签 / 考纲范围（可选）</label>
          <input name="tag" placeholder="例如：期末考点 15–18" value="${escHtml(existing ? existing.tag : '')}">
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-tonal" data-action="close-modal">取消</button>
          <button type="submit" class="btn btn-primary">保存章节</button>
        </div>
      </form>
    `);

    document.getElementById('chapterForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      if (existing) {
        existing.name = fd.get('name').trim();
        existing.tag = fd.get('tag').trim();
        showToast('章节已修改');
      } else {
        const nc = {
          id: uid('chap'),
          name: fd.get('name').trim(),
          tag: fd.get('tag').trim(),
          cards: []
        };
        subj.chapters.push(nc);
        state.activeChapterId = nc.id;
        showToast('已新建章节');
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  function openSubjectsManagerModal() {
    toggleSheet(false);
    const rows = state.subjects.map(s => `
      <div class="sheet-row" style="margin-bottom:8px;cursor:default;">
        <div>
          <div style="font-weight:700;">${escHtml(s.emoji || '📘')} ${escHtml(s.name)}</div>
          <div style="font-size:12px;opacity:0.75;">${s.chapters.length} 个章节</div>
        </div>
        <div style="display:flex;gap:4px;">
          <button class="mini-btn" data-action="edit-subject-form" data-id="${escHtml(s.id)}" title="修改"><i data-lucide="pencil" style="width:14px;height:14px;"></i></button>
          <button class="mini-btn" data-action="delete-subject" data-id="${escHtml(s.id)}" title="删除"><i data-lucide="trash-2" style="width:14px;height:14px;"></i></button>
        </div>
      </div>
    `).join('');

    openModal(`
      <h3 class="modal-title">学科管理</h3>
      <div style="margin-bottom:18px;">${rows}</div>
      <form id="addSubjectForm" style="padding-top:14px;border-top:1px solid var(--outline-subtle);">
        <div style="display:grid;grid-template-columns:80px 1fr;gap:10px;">
          <div class="field">
            <label>图标</label>
            <input name="emoji" value="📐" maxlength="4">
          </div>
          <div class="field">
            <label>新建学科名称</label>
            <input name="name" required placeholder="例如：大学物理 / C语言">
          </div>
        </div>
        <div class="field">
          <label>学科简介（可选）</label>
          <input name="subtitle" placeholder="例如：期末重点与公式整理">
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-tonal" data-action="close-modal">关闭</button>
          <button type="submit" class="btn btn-primary">+ 添加到 Dock</button>
        </div>
      </form>
    `);

    document.getElementById('addSubjectForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const ns = {
        id: uid('subj'),
        emoji: fd.get('emoji').trim() || '📘',
        name: fd.get('name').trim(),
        subtitle: fd.get('subtitle').trim(),
        chapters: [{ id: uid('chap'), name: '第一章', tag: '新建章节', cards: [] }]
      };
      state.subjects.push(ns);
      state.activeSubjectId = ns.id;
      state.activeChapterId = ns.chapters[0].id;
      saveState();
      closeModal();
      renderAll();
      showToast(`已添加学科「${ns.name}」`);
    });
  }

  function openEditSubjectModal(subjId) {
    const s = state.subjects.find(x => x.id === subjId);
    if (!s) return;
    openModal(`
      <h3 class="modal-title">修改学科信息</h3>
      <form id="editSubjForm">
        <div style="display:grid;grid-template-columns:80px 1fr;gap:10px;">
          <div class="field"><label>图标</label><input name="emoji" value="${escHtml(s.emoji || '📘')}" maxlength="4"></div>
          <div class="field"><label>学科名称</label><input name="name" required value="${escHtml(s.name)}"></div>
        </div>
        <div class="field"><label>简介</label><input name="subtitle" value="${escHtml(s.subtitle || '')}"></div>
        <div class="modal-actions">
          <button type="button" class="btn btn-tonal" data-action="open-manage-subjects">返回</button>
          <button type="submit" class="btn btn-primary">保存修改</button>
        </div>
      </form>
    `);
    document.getElementById('editSubjForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      s.emoji = fd.get('emoji').trim() || '📘';
      s.name = fd.get('name').trim();
      s.subtitle = fd.get('subtitle').trim();
      saveState();
      closeModal();
      renderAll();
      showToast('学科信息已更新');
    });
  }

  function openConfirmModal(message, onConfirm) {
    openModal(`
      <h3 class="modal-title">确认删除</h3>
      <p style="color:var(--ink-variant);margin:0 0 18px;">${escHtml(message)}</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-tonal" data-action="close-modal">取消</button>
        <button type="button" class="btn btn-danger" id="btnConfirmOk">确认删除</button>
      </div>
    `);
    document.getElementById('btnConfirmOk').addEventListener('click', () => {
      onConfirm();
      closeModal();
    });
  }

  const AI_NOTE_PROMPT = StudyAuthoring.prompt

  function parseAndImportHtml(rawHtml, filename) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    const getMeta = (name) => doc.querySelector(`meta[name="${name}"]`)?.getAttribute('content')?.trim() || '';

    const activeSubj = getActiveSubject();
    const activeChap = getActiveChapter();

    const subjName = getMeta('studydock-subject') || activeSubj.name;
    const subjEmoji = getMeta('studydock-emoji') || '📘';
    const chapName = getMeta('studydock-chapter') || doc.title?.trim() || filename.replace(/\.html?$/i, '') || (activeChap ? activeChap.name : '导入章节');
    const chapTag = getMeta('studydock-tag') || 'HTML 导入';

    let subj = state.subjects.find(s => s.name === subjName);
    if (!subj) {
      subj = { id: uid('subj'), name: subjName, emoji: subjEmoji, subtitle: '通过 HTML 自动导入创建', chapters: [] };
      state.subjects.push(subj);
    }

    let chap = subj.chapters.find(c => c.name === chapName);
    if (!chap) {
      chap = { id: uid('chap'), name: chapName, tag: chapTag, cards: [] };
      subj.chapters.push(chap);
    }

    // HTML imports pass through the same sanitizer used to render notes.
    doc.querySelectorAll('script').forEach(el => el.remove());

    const cardEls = Array.from(doc.querySelectorAll('article.note-card'));
    let addedCount = 0;

    if (cardEls.length > 0) {
      cardEls.forEach(el => {
        const type = el.getAttribute('data-type') || 'core';
        const wide = el.getAttribute('data-wide') === 'true' || el.classList.contains('wide');
        const badge = el.getAttribute('data-badge') || el.querySelector('.badge')?.textContent?.trim() || 'HTML 导入';
        const title = el.querySelector('.card-title, h1, h2, h3')?.textContent?.trim() || chapName;
        const bodyEl = el.querySelector('.card-body');
        const content = bodyEl ? bodyEl.innerHTML.trim() : el.innerHTML.trim();
        chap.cards.push({
          id: uid('card'),
          type: ['core', 'exam', 'errata', 'warn'].includes(type) ? type : 'core',
          wide,
          mastered: false,
          badge,
          title,
          isHtml: true,
          content: clean(content)
        });
        addedCount++;
      });
    } else {
      const bodyHtml = doc.body ? doc.body.innerHTML.trim() : rawHtml;
      chap.cards.push({
        id: uid('card'),
        type: 'core',
        wide: true,
        mastered: false,
        badge: chapTag,
        title: doc.title?.trim() || filename.replace(/\.html?$/i, '') || '导入的 HTML 笔记',
        isHtml: true,
        content: clean(bodyHtml)
      });
      addedCount = 1;
    }

    state.activeSubjectId = subj.id;
    state.activeChapterId = chap.id;
    saveState();
    renderAll();
    return { subjName: subj.name, chapName: chap.name, addedCount };
  }

  function openImportHtmlModal() {
    toggleSheet(false);
    openModal(`
      <h3 class="modal-title">导入 AI 生成的 HTML 笔记</h3>
      <p style="font-size:13.5px;color:var(--ink-variant);margin-top:0;">选择或拖入按规范生成的 <strong>.html</strong> 文件，系统会自动识别学科与章节并归入底部悬浮 Dock。</p>
      <div class="dropzone" id="htmlDropzone">
        <i data-lucide="file-code-2" style="width:28px;height:28px;color:var(--primary);margin-bottom:6px;"></i>
        <div style="font-weight:700;color:var(--ink);">点击选择 HTML 文件，或直接拖放到这里</div>
        <div style="font-size:12.5px;color:var(--ink-variant);margin-top:4px;">支持一次导入多个 .html 文件</div>
        <input type="file" id="htmlFileInput" accept=".html,.htm,text/html" multiple style="display:none;">
      </div>
      <div class="field">
        <label>或直接粘贴 AI 输出的 HTML 代码</label>
        <textarea id="htmlPasteArea" placeholder="粘贴完整 HTML 代码后点击下方导入..."></textarea>
      </div>
      <div class="field">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <label style="margin:0;">配套 AI 整理提示词（复制发给 AI 即可生成兼容 HTML）</label>
          <button type="button" class="btn btn-tonal" id="btnCopyAiPrompt" style="height:28px;padding:0 12px;font-size:12px;">复制提示词</button>
        </div>
        <div class="prompt-box">${escHtml(AI_NOTE_PROMPT)}</div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-tonal" data-action="close-modal">关闭</button>
        <button type="button" class="btn btn-primary" id="btnRunPasteImport">解析粘贴的 HTML</button>
      </div>
    `);

    const dz = document.getElementById('htmlDropzone');
    const fi = document.getElementById('htmlFileInput');

    dz.addEventListener('click', () => fi.click());
    dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('dragover'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
    dz.addEventListener('drop', e => {
      e.preventDefault();
      dz.classList.remove('dragover');
      handleHtmlFiles(e.dataTransfer.files);
    });
    fi.addEventListener('change', e => handleHtmlFiles(e.target.files));

    function handleHtmlFiles(files) {
      if (!files || !files.length) return;
      let totalCards = 0;
      let lastInfo = null;
      let pending = files.length;
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = ev => {
          lastInfo = parseAndImportHtml(ev.target.result, file.name);
          totalCards += lastInfo.addedCount;
          pending--;
          if (pending === 0) {
            closeModal();
            showToast(`已导入 ${totalCards} 张卡片至「${lastInfo.subjName} · ${lastInfo.chapName}」`);
          }
        };
        reader.readAsText(file, 'utf-8');
      });
    }

    document.getElementById('btnRunPasteImport').addEventListener('click', () => {
      const code = document.getElementById('htmlPasteArea').value.trim();
      if (!code) { showToast('请先粘贴 HTML 代码'); return; }
      const info = parseAndImportHtml(code, 'pasted-note.html');
      closeModal();
      showToast(`已导入 ${info.addedCount} 张卡片至「${info.subjName} · ${info.chapName}」`);
    });

    document.getElementById('btnCopyAiPrompt').addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(AI_NOTE_PROMPT).then(() => showToast('AI 提示词已复制')).catch(() => fallbackCopy(AI_NOTE_PROMPT));
      } else {
        fallbackCopy(AI_NOTE_PROMPT);
      }
    });
  }

  const native=location.hostname==='appassets.androidplatform.net'
  const clean=html=>DOMPurify.sanitize(html,{
    ALLOW_DATA_ATTR:false,FORBID_ATTR:['style','id','name','href','xlink:href','src','srcset','formaction','autofocus'],
    FORBID_TAGS:['style','form','input','button','select','textarea','image','img','use','audio','video','foreignObject','animate','set','template','dialog']
  })
  const KATEX_DELIMITERS = [
    {left: '$$', right: '$$', display: true},
    {left: '\\[', right: '\\]', display: true},
    {left: '\\(', right: '\\)', display: false},
    {left: '$', right: '$', display: false}
  ];
  function renderMath(root) {
    if (!root || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(root, {delimiters: KATEX_DELIMITERS, throwOnError: false, strict: 'ignore'});
    } catch (error) {
      console.warn('KaTeX render failed', error);
    }
  }
  window.dismissPanel=()=>{
    if(document.getElementById('modalBackdrop').classList.contains('open'))closeModal()
    else if(sheetMode)toggleSheet(false)
    else return false
    return true
  }
  function exportChapterToStudyDockHtml(subj, chap) {
    const cardsHtml = chap.cards.map(c => `  <article class="note-card" data-type="${escHtml(c.type)}" data-wide="${c.wide ? 'true' : 'false'}" data-badge="${escHtml(c.badge || '知识点')}">
    <h2 class="card-title">${escHtml(c.title)}</h2>
    <div class="card-body">${c.isHtml ? clean(c.content) : formatPlainText(c.content)}</div>
  </article>`).join('\n');
    return `<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n  <meta charset="UTF-8">\n  <meta name="studydock-subject" content="${escHtml(subj.name)}">\n  <meta name="studydock-emoji" content="${escHtml(subj.emoji || '📘')}">\n  <meta name="studydock-chapter" content="${escHtml(chap.name)}">\n  <meta name="studydock-tag" content="${escHtml(chap.tag || '笔记')}">\n  <title>${escHtml(chap.name)}</title>\n</head>\n<body>\n${cardsHtml}\n</body>\n</html>`;
  }

  function renderShareHtml(subject, chapter) {
    const styles = `
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.19.4/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.19.4/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.19.4/dist/contrib/auto-render.min.js"></script>
  <script>document.addEventListener("DOMContentLoaded",function(){if(window.renderMathInElement){renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"\\\\[",right:"\\\\]",display:true},{left:"\\\\(",right:"\\\\)",display:false},{left:"$",right:"$",display:false}],throwOnError:false,strict:"ignore"});}});</script>
  <style>
  :root{--surface:#F7F9FF;--surface-low:#EFF3FC;--surface-lowest:#FFFFFF;--surface-container:#E7EDF9;--ink:#161B26;--ink-variant:#434B5E;--outline:#C4CCDF;--outline-subtle:rgba(22,27,38,0.08);--primary:#2B50D8;--on-primary:#FFFFFF;--primary-container:#D8E2FF;--on-primary-container:#071D6B;--tertiary:#8B3F7B;--tertiary-container:#FFD7F1;--error:#BA1A1A;--error-container:#FFE0E0;--on-error-container:#410002}
  body{font:16px/1.7 system-ui;max-width:860px;margin:24px auto;padding:0 18px;overflow-wrap:anywhere;color:var(--ink);background:var(--surface-lowest)}
  article{border-bottom:1px solid var(--outline-subtle);padding:14px 0}
  h2{margin:0 0 8px;font-size:20px;font-weight:800;color:var(--ink)}
  h3{margin:14px 0 6px;font-size:20px;font-weight:800;color:var(--ink)}
  p{margin:0 0 10px}.card-body ul,.card-body ol{margin:6px 0 10px;padding-left:20px}.card-body li{margin-bottom:5px}
  svg{max-width:100%;height:auto}
  table{display:block;overflow-x:auto;width:100%;border-collapse:collapse;margin:10px 0;font-size:14px}
  th,td{padding:8px 10px;text-align:left;border-bottom:1px solid var(--outline-subtle)}th{background:var(--surface-low);color:var(--ink);font-weight:700}tr:last-child td{border-bottom:none}
  blockquote{margin:10px 0;padding:10px 14px;border-left:4px solid var(--tertiary);background:var(--surface-low);border-radius:0 14px 14px 0}
  code{font-family:"JetBrains Mono","Noto Sans SC",monospace;background:var(--surface-low);padding:1px 6px;border-radius:6px;font-size:0.92em}
  .eq-box{background:var(--surface-low);border-radius:18px;padding:12px 16px;margin:10px 0;border-left:4px solid var(--primary);color:var(--ink);overflow-x:auto}
  .formula-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin:8px 0 10px}
  .formula-chip{background:var(--surface-low);border-radius:14px;padding:9px 12px;font-size:13.5px;color:var(--ink)}
  .formula-chip small{display:block;font-size:11.5px;color:var(--ink-variant);margin-top:2px}
  .err-row{display:grid;grid-template-columns:72px 1fr 1fr;gap:10px;padding:10px 12px;border-radius:16px;background:var(--surface-low);margin-bottom:8px;font-size:13.5px;align-items:start}
  .err-loc{font-family:"JetBrains Mono",monospace;font-size:12px;font-weight:700;color:var(--on-error-container);background:var(--error-container);padding:3px 8px;border-radius:9999px;text-align:center}
  .wrong{color:var(--error);text-decoration:line-through;font-weight:600}
  .right{color:var(--primary);font-weight:700}
  ${StudyAuthoring.animationCss}
  </style>`;
    return exportChapterToStudyDockHtml(subject, chapter).replace("</head>", () => styles + "</head>");
  }

  function openBackupModal() {
    openModal(`
      <h3 class="modal-title">本地笔记备份与恢复</h3><p>个人笔记保存在本机。换机或卸载前请先导出 JSON。</p><input type="file" id="backupFile" accept=".json,application/json">
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:16px 0;">
        <button type="button" class="btn btn-primary" id="btnExportJson"><i data-lucide="download" style="width:15px;height:15px;"></i>导出 JSON</button>
        <button type="button" class="btn btn-tonal" id="btnCopyJson"><i data-lucide="copy" style="width:15px;height:15px;"></i>复制 JSON</button>
        <button type="button" class="btn btn-danger" id="btnResetDefault"><i data-lucide="rotate-ccw" style="width:15px;height:15px;"></i>恢复默认笔记</button>
      </div>
      <div class="field">
        <label>粘贴 JSON 导入数据</label>
        <textarea id="importArea" placeholder='粘贴之前导出的 JSON 内容后点击下方导入...'></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-tonal" data-action="close-modal">关闭</button>
        <button type="button" class="btn btn-primary" id="btnImportJson">导入覆盖</button>
      </div>
    `);

    document.getElementById("backupFile").onchange=e=>{const file=e.target.files[0];if(file){const r=new FileReader();r.onload=()=>document.getElementById("importArea").value=r.result;r.readAsText(file)}}
    document.getElementById('btnExportJson').addEventListener('click', () => {
      if(native){prompt("export-json",JSON.stringify(state,null,2));return}
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'studynote-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出 JSON 备份文件');
    });

    document.getElementById('btnCopyJson').addEventListener('click', () => {
      const txt = JSON.stringify(state, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('JSON 已复制到剪贴板')).catch(() => fallbackCopy(txt));
      } else {
        fallbackCopy(txt);
      }
    });

    document.getElementById('btnImportJson').addEventListener('click', () => {
      try {
        const parsed = JSON.parse(document.getElementById('importArea').value);
        if (!parsed || !Array.isArray(parsed.subjects) || !parsed.subjects.length) throw new Error();
        if(!parsed.subjects.every(s=>typeof s.name==="string" && Array.isArray(s.chapters) && s.chapters.every(ch=>typeof ch.name==="string" && Array.isArray(ch.cards) && ch.cards.every(c=>typeof c.title==="string" && typeof c.content==="string"))))throw Error()
        state = parsed;
        saveState();
        closeModal();
        renderAll();
        showToast('数据导入成功');
      } catch (e) {
        showToast('JSON 格式无效，请检查后重试');
      }
    });

    document.getElementById('btnResetDefault').addEventListener('click', () => {
      openConfirmModal('将恢复为内置的高等数学 A1 勘误与考纲默认笔记，确定继续吗？', () => {
        state = JSON.parse(JSON.stringify(DEFAULT_DATA));
        saveState();
        renderAll();
        showToast('已恢复默认笔记');
      });
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast('JSON 已复制到剪贴板'); } catch (e) {}
    document.body.removeChild(ta);
  }

  // =========================================================
  // Global Event Delegation
  // =========================================================
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    if (["select-subject","select-chapter-close","select-chapter"].includes(action) && !e.target.closest(".mini-btn")) {
      document.querySelector(".app-shell").scrollTop=0;
      window.scrollTo(0,0);
    }
    const id = btn.getAttribute('data-id');

    if (action === 'select-subject') {
      if (e.target.closest('.mini-btn')) return;
      state.activeSubjectId = id;
      const subj = getActiveSubject();
      state.activeChapterId = subj.chapters[0] ? subj.chapters[0].id : null;
      saveState();
      toggleSheet(false);
      renderAll();
    } else if (action === 'select-chapter') {
      state.activeChapterId = id;
      saveState();
      renderAll();
    } else if (action === 'select-chapter-close') {
      if (e.target.closest('.mini-btn')) return;
      state.activeChapterId = id;
      saveState();
      toggleSheet(false);
      renderAll();
    } else if (action === 'open-sheet') {
      toggleSheet(btn.getAttribute('data-mode'));
    } else if (action === 'close-sheet') {
      toggleSheet(false);
    } else if (action === 'set-seed') {
      document.documentElement.setAttribute('data-seed', btn.getAttribute('data-seed'));
      renderDockSheet();
    } else if (action === 'toggle-theme') {
      const html = document.documentElement;
      html.setAttribute('data-theme', html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      renderDockSheet();
    } else if (action === 'ai-note') {
      authoring.open();
    } else if (action === 'share-card' || action === 'share-chapter') {
      sharing.exportLink(action === 'share-card' ? id : null);
    } else if (action === 'receive-link') {
      sharing.acceptLink();
    } else if (action === 'open-import-html') {
      openImportHtmlModal();
    } else if (action === 'open-backup') {
      toggleSheet(false);
      openBackupModal();
    } else if (action === 'open-add-chapter') {
      openChapterModal();
    } else if (action === 'edit-chapter') {
      e.stopPropagation();
      openChapterModal(id);
    } else if (action === 'delete-chapter') {
      e.stopPropagation();
      const subj = getActiveSubject();
      if (subj.chapters.length <= 1) {
        showToast('每个学科至少保留一个章节');
        return;
      }
      openConfirmModal('确定删除该章节及其下的所有笔记卡片吗？', () => {
        subj.chapters = subj.chapters.filter(c => c.id !== id);
        if (state.activeChapterId === id) state.activeChapterId = subj.chapters[0].id;
        saveState();
        renderAll();
        showToast('章节已删除');
      });
    } else if (action === 'open-manage-subjects') {
      openSubjectsManagerModal();
    } else if (action === 'edit-subject-form') {
      e.stopPropagation();
      toggleSheet(false);
      openEditSubjectModal(id);
    } else if (action === 'delete-subject') {
      e.stopPropagation();
      if (state.subjects.length <= 1) {
        showToast('至少需要保留一个学科');
        return;
      }
      openConfirmModal('确定删除该学科及全部章节笔记吗？', () => {
        state.subjects = state.subjects.filter(s => s.id !== id);
        if (state.activeSubjectId === id) {
          state.activeSubjectId = state.subjects[0].id;
          state.activeChapterId = state.subjects[0].chapters[0]?.id || null;
        }
        saveState();
        renderAll();
        showToast('学科已删除');
      });
    } else if (action === 'open-add-card') {
      openCardModal();
    } else if (action === 'edit-card') {
      openCardModal(id);
    } else if (action === 'delete-card') {
      const chap = getActiveChapter();
      openConfirmModal('确定删除这张笔记卡片吗？', () => {
        chap.cards = chap.cards.filter(c => c.id !== id);
        saveState();
        renderAll();
        showToast('卡片已删除');
      });
    } else if (action === 'toggle-master') {
      const chap = getActiveChapter();
      const card = chap.cards.find(c => c.id === id);
      if (card) {
        card.mastered = !card.mastered;
        saveState();
        renderAll();
      }
    } else if (action === 'close-modal') {
      closeModal();
    }
  });

  // FAB Controls
  document.getElementById('dockFab').addEventListener('click', () => {
    toggleSheet(false);
    openCardModal();
  });

  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderCards();
      if (window.lucide) window.lucide.createIcons();
    });
  });

  document.getElementById('searchInput').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderCards();
    if (window.lucide) window.lucide.createIcons();
  });

  document.getElementById('modalBackdrop').addEventListener('click', e => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });

  renderAll();
  let sharing;
  const showTool = html=>{toggleSheet(false);openModal(html)};
  function previewNote(html, filename, title) {
    const doc=new DOMParser().parseFromString(html,'text/html');
    const cards=doc.querySelectorAll('article.note-card');
    const preview=cards.length ? Array.from(cards, card=>'<section><h3>'+
      escHtml(card.querySelector('.card-title,h2')?.textContent || '笔记')+'</h3>'+
      clean(card.querySelector('.card-body')?.innerHTML || card.innerHTML)+'</section>').join('') : clean(doc.body.innerHTML);
    showTool('<h3 class="modal-title">'+escHtml(title)+'</h3><div class="card-body note-preview">'+preview+
      '</div><div class="modal-actions"><button class="btn btn-tonal" data-action="close-modal">取消</button>'+
      '<button class="btn btn-primary" id="confirmNote">确认导入</button></div>');
    renderMath(document.querySelector('.note-preview'));
    document.getElementById('confirmNote').onclick=()=>{
      const info=parseAndImportHtml(html,filename);
      closeModal();
      showToast('已导入 '+info.addedCount+' 张卡片');
    };
  }
  const authoring=StudyAuthoring.start({modal:showTool, preview:previewNote, esc:escHtml, toast:showToast});
  StudySync.start({
    current:()=>({subject:getActiveSubject(),chapter:getActiveChapter()}),
    bindSharing:actions=>{sharing=actions},
    preview:previewNote, renderShare:renderShareHtml,
    copy:async text=>{
      try{await navigator.clipboard.writeText(text);showToast('链接已复制')}
      catch(error){fallbackCopy(text)}
    },
    get:()=>state,render:exportChapterToStudyDockHtml,esc:escHtml,toast:showToast,
    modal:html=>{toggleSheet(false);openModal(html)},
    apply:next=>{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));state=next;renderAll()}
  })
})();





