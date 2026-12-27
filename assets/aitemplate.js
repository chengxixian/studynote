// 由 templates/ai-note-template.html 生成；修改模板后请同步覆盖本文件。
window.STUDYNOTE_HTML_TEMPLATE = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="studydock-subject" content="数学">
<meta name="studydock-emoji" content="📘">
<meta name="studydock-chapter" content="正弦函数与相位平移">
<meta name="studydock-tag" content="正弦函数、周期、振幅、相位">
<title>正弦函数与相位平移</title>
</head>
<body>
<article class="note-card" data-type="core" data-wide="false" data-badge="定义">
<h2 class="card-title">正弦函数的基本性质</h2>
<div class="card-body">
<p>函数 <strong>$y=\\sin x$</strong> 的振幅为 $1$，最小正周期为 $2\\pi$。一个周期内，它在 $x=\\dfrac{\\pi}{2}$ 处取得最大值 $1$，在 $x=\\dfrac{3\\pi}{2}$ 处取得最小值 $-1$。</p>
<div class="eq-box">$$\\sin(x+2\\pi)=\\sin x,\\qquad A=1,\\qquad T=2\\pi$$</div>
<div class="formula-grid">
<div class="formula-chip">振幅 $A=1$<small>中线到峰值的距离</small></div>
<div class="formula-chip">周期 $T=2\\pi$<small>图像重复一次的最小正间距</small></div>
<div class="formula-chip">相位 $\\varphi=0$<small>$y=\\sin(x-\\varphi)$ 是向右平移 $\\varphi$</small></div>
</div>
<figure class="svg-wrap">
<svg viewBox="0 0 640 360" width="100%" role="img" aria-label="正弦函数 y = sin(x) 在一个周期 [0, 2π] 内的图像，标出峰值与谷值">
<title>正弦函数一个周期的图像</title>
<g stroke="currentColor" fill="none">
<line x1="55" y1="170" x2="584" y2="170"/>
<polyline points="575,165 584,170 575,175"/>
<line x1="80" y1="265" x2="80" y2="52"/>
<polyline points="75,61 80,52 85,61"/>
<path d="M 75 80 H 85 M 75 260 H 85 M 200 165 V 175 M 320 165 V 175 M 440 165 V 175 M 560 165 V 175"/>
<line x1="80" y1="80" x2="200" y2="80" stroke-dasharray="4 5"/>
<line x1="80" y1="260" x2="440" y2="260" stroke-dasharray="4 5"/>
</g>
<polyline points="80,170 110,135.6 140,106.4 170,86.9 200,80 230,86.9 260,106.4 290,135.6 320,170 350,204.4 380,233.6 410,253.1 440,260 470,253.1 500,233.6 530,204.4 560,170" fill="none" stroke="var(--primary)" stroke-width="3"/>
<g fill="currentColor" font-size="16">
<text x="80" y="37" text-anchor="middle">y</text>
<text x="69" y="85" text-anchor="end">1</text>
<text x="69" y="265" text-anchor="end">−1</text>
<text x="80" y="195" text-anchor="middle">0</text>
<text x="200" y="195" text-anchor="middle">π/2</text>
<text x="320" y="195" text-anchor="middle">π</text>
<text x="440" y="195" text-anchor="middle">3π/2</text>
<text x="560" y="195" text-anchor="middle">2π</text>
<text x="578" y="221" text-anchor="middle">x</text>
<text x="200" y="65" text-anchor="middle">峰值</text>
<text x="440" y="281" text-anchor="middle">谷值</text>
<text x="505" y="49">y = sin(x)</text>
</g>
</svg>
<figcaption>按 $\\pi/8$ 间隔采点绘制。虚线标出峰值 $y=1$ 与谷值 $y=-1$，横轴单位为弧度。</figcaption>
</figure>
</div>
</article>
<article class="note-card" data-type="exam" data-wide="false" data-badge="例题">
<h2 class="card-title">例题：相位平移的方向</h2>
<div class="card-body">
<details class="example-box">
<summary>把 $y=\\sin x$ 改为 $y=\\sin\\left(x-\\dfrac{\\pi}{6}\\right)$，图像向哪边平移？</summary>
<div class="example-solution">
<p><strong>答案：</strong>向右平移 $\\dfrac{\\pi}{6}$；振幅仍为 $1$，周期仍为 $2\\pi$。</p>
<p><strong>解析：</strong></p>
<ol>
<li>令括号内 $x-\\dfrac{\\pi}{6}$ 等于原来的 $x$，得到 $x'=x+\\dfrac{\\pi}{6}$。</li>
<li>新图中的每个点都比原来向右移动 $\\dfrac{\\pi}{6}$。</li>
<li>所以图像向右平移 $\\dfrac{\\pi}{6}$，振幅和周期不变。</li>
</ol>
<details class="sn-demo">
<summary>播放演示：图像向右平移 $\\dfrac{\\pi}{6}$</summary>
<figure class="svg-wrap">
<svg viewBox="0 0 640 360" width="100%" role="img" aria-label="正弦曲线向右平移 π/6 的演示，虚线表示原图，实线表示移动后的曲线">
<title>正弦曲线向右平移 π/6</title>
<g stroke="currentColor" fill="none">
<path d="M76 162 H615 M605 157 L615 162 L605 167 M120 262 V50 M115 60 L120 50 L125 60"/>
<path d="M115 92 H125 M115 162 H125 M115 232 H125 M228 157 V167 M336 157 V167 M444 157 V167 M552 157 V167"/>
</g>
<g fill="currentColor" font-size="16">
<text x="132" y="58">y</text>
<text x="560" y="214" text-anchor="middle">x（弧度）</text>
<text x="104" y="184">0</text>
<text x="96" y="97">1</text>
<text x="86" y="237">−1</text>
<text x="228" y="185" text-anchor="middle">π/2</text>
<text x="336" y="185" text-anchor="middle">π</text>
<text x="444" y="185" text-anchor="middle">3π/2</text>
<text x="552" y="185" text-anchor="middle">2π</text>
</g>
<g class="sn-step-a">
<polyline points="120,162 156,126 192,99.65 228,90 264,99.65 300,126 336,162 372,198 408,224.35 444,234 480,224.35 516,198 552,162" fill="none" stroke="var(--error)" stroke-width="3" stroke-dasharray="7 5"/>
</g>
<g class="sn-step-b">
<polyline points="156,162 192,126 228,99.65 264,90 300,99.65 336,126 372,162 408,198 444,224.35 480,234 516,224.35 552,198 588,162" fill="none" stroke="var(--primary)" stroke-width="3"/>
</g>
<g class="sn-move">
<circle cx="228" cy="90" r="5" fill="var(--primary)"/>
</g>
<g class="sn-pulse">
<circle cx="264" cy="90" r="7" fill="none" stroke="var(--primary)" stroke-width="2"/>
</g>
<g class="sn-step-c" fill="currentColor" font-size="16">
<line x1="110" y1="306" x2="150" y2="306" stroke="var(--error)" stroke-width="3" stroke-dasharray="7 5"/>
<text x="160" y="312">原图 y = sin(x)</text>
<line x1="360" y1="306" x2="400" y2="306" stroke="var(--primary)" stroke-width="3"/>
<text x="410" y="312" fill="var(--primary)">向右平移 π/6</text>
</g>
</svg>
<figcaption>虚线为原图，实线为 $y=\\sin\\left(x-\\dfrac{\\pi}{6}\\right)$；蓝色圆点从原波峰平移到了新波峰。</figcaption>
</figure>
<ol>
<li>初态：原图波峰在 $x=\\dfrac{\\pi}{2}$。</li>
<li>整条曲线向右移动 $\\dfrac{\\pi}{6}$，新波峰到达 $x=\\dfrac{2\\pi}{3}$。</li>
<li>振幅仍为 $1$，周期仍为 $2\\pi$。</li>
</ol>
</details>
<p><strong>结论：</strong>括号内减去常数使图像向右移；记住口诀“左加右减”。</p>
</div>
</details>
</div>
</article>
<article class="note-card" data-type="errata" data-wide="false" data-badge="易错点">
<h2 class="card-title">易错点：平移方向看括号内</h2>
<div class="card-body">
<div class="err-row">
<span class="err-loc">方向</span>
<div><span class="wrong">$y=\\sin\\left(x-\\dfrac{\\pi}{6}\\right)$ 是向左平移</span></div>
<div><span class="right">向右平移 $\\dfrac{\\pi}{6}$</span>；$y=\\sin\\left(x+\\dfrac{\\pi}{6}\\right)$ 才向左平移</div>
</div>
<ul>
<li>只改变相位时，振幅与周期都不变。</li>
<li>先找使括号内等于 $0$ 的 $x$，再看原图对应点移动到了哪里。</li>
</ul>
</div>
</article>
</body>
</html>
`;
