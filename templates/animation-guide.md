# studynote 数学动画与 HTML 模板说明

App 里所有公式统一使用 **LaTeX**：行内 `$...$`、独立 `$$...$$`（放在 `<div class="eq-box">` 内）。App 内置 KaTeX 0.19.4（MIT）离线渲染；SVG 内的坐标刻度、点名与图例是图形标签，可用普通文字或 `π/2` 这样的简单符号，正文、例题、表格、`figcaption` 与步骤说明必须写 LaTeX。

## 0. 与软件现有风格一致

- **复用软件已有的类，不自定义样式**：`<article class="note-card" data-type="core|exam|errata|warn" data-badge="…">`、`<h2 class="card-title">`、`<div class="card-body">`；公式/性质速查用 `.formula-grid` + `.formula-chip`（`<small>` 写说明），勘误/错因对比用 `.err-row` + `.err-loc` + `.wrong` + `.right`，公式块用 `.eq-box`，图用 `figure.svg-wrap`。
- **颜色只用主题变量**：中性线条与文字用 `currentColor`；强调色用 `var(--primary)`，错误/对比色用 `var(--error)`，次要强调可用 `var(--tertiary)`。这样在 cobalt/violet/sage/rose 主题与深色模式下都会跟随 App 变色；不要写死 `#3155d8`、`#b84728` 等十六进制颜色。
- **不要写内联 `style`、自定义 `<style>`、字体或脚本**；圆角、表面色、间距由 App 的 `.eq-box` / `.formula-chip` / `.sn-demo` / `.example-box` 样式统一提供。
- 卡片类型用 `data-type` 表达：`core` 知识点、`exam` 例题、`errata` 易错/勘误、`warn` 提醒；徽章文字放 `data-badge`，App 会自动套用现有的 M3E 渐变与徽章。

## 1. 例题折叠模板（先只显示题目）

`<details class="example-box">` 默认收起，只显示 `summary` 中的题目；点击后展开 `example-solution`，看到答案、解析和可选的动画演示。

```html
<article class="note-card" data-type="exam" data-wide="false" data-badge="例题">
  <h2 class="card-title">例题：相位平移的方向</h2>
  <div class="card-body">
    <details class="example-box">
      <summary>把 $y=\sin x$ 改为 $y=\sin\left(x-\dfrac{\pi}{6}\right)$，图像向哪边平移？</summary>
      <div class="example-solution">
        <p><strong>答案：</strong>向右平移 $\dfrac{\pi}{6}$；振幅仍为 $1$，周期仍为 $2\pi$。</p>
        <p><strong>解析：</strong></p>
        <ol>
          <li>令括号内 $x-\dfrac{\pi}{6}$ 等于原来的 $x$，得到 $x'=x+\dfrac{\pi}{6}$。</li>
          <li>新图中的每个点都比原来向右移动 $\dfrac{\pi}{6}$。</li>
        </ol>
        <!-- 这里可以再放 <details class="sn-demo"> 动画 -->
      </div>
    </details>
  </div>
</article>
```

- 题干放 `summary`，`answer` 和解析放 `.example-solution`；不要在折叠框外重复写题目。
- 题目后会自动显示「展开解析 / 收起解析」的 M3E 胶囊标签，边框、圆角、底色与主题色由 App 统一渲染。
- 完整范例：`templates/ai-note-template.html` 的例题卡片。

## 2. 数学演示动画的通用写法

动画放进 `<details class="sn-demo"><summary>播放演示：…</summary>…</details>`，每次展开播放一次。

可用的动画类：

| 类名 | 效果 | 适合场景 |
| --- | --- | --- |
| `sn-step-a` / `sn-step-b` / `sn-step-c` | 按 0s / 0.65s / 1.3s 依次淡入 | 初态 → 变化/辅助线 → 结论（最稳，优先用） |
| `sn-pulse` | 透明度闪动强调 | 切点、交点、动点、极限逼近处 |
| `sn-move` | 水平向右平移 36px（往返两次） | 点、线段、图例的小范围水平移动 |
| `sn-spin` | 绕自身中心旋转 360° | 旋转体、转盘、绕轴旋转 |

注意：SVG 内不能用 `foreignObject`、脚本或 CSS `style` 属性；不要用 `<animate>`。外层统一 `viewBox="0 0 640 360"`、`width="100%"`、`role="img"`、`aria-label` 和 `<title>`；配 `figure.svg-wrap` 与 `<figcaption>`。每张图下方再用 `<ol>` 写清每一步，关闭动画时也能读懂。

## 3. 四类题型模板

可导入的完整范例：`templates/math-animation-templates.html`（4 张例题卡，均含折叠解析和一段可播放动画）。

### 3.1 平面几何

- 思路：基本图形（圆、三角形、直线）→ 辅助线/切线/变换后的图形 → 垂直、平行、相等标记与结论。
- 画法：圆用 `<circle>`；直线用 `<line>`；垂直用「直角小方块」`<path d="M… H… V…">` 或 `⊥` 文字标注；等长/平行用线型或双刻度区分。
- 动画：`sn-step-a` 画基本图形与关键点，`sn-step-b` 画辅助线/切线，`sn-step-c` 画直角标记与结论；切点用 `sn-pulse`。
- 示例（`math-animation-templates.html` 第 1 卡）：圆的切线 `l` 在切点 `T` 出现，再显示 `OT \perp l` 的直角标记。

### 3.2 解析几何

- 思路：先画带刻度的坐标系（原点、x/y 轴、单位刻度）→ 原直线/曲线 → 参数变化后的直线/曲线 → 标出定点、交点、切点或方程。
- 画法：先把数学坐标换算成像素坐标再画 `<line>` / `<polyline>`；刻度点用短线段，数字用 `<text>`；两条直线用颜色 + 线型（虚线/实线）区分，并标出定点 `P`。
- 动画：`sn-step-a` 画原直线（如 $k=1$），`sn-step-b` 画参数变化后的直线（如 $k=2$），`sn-step-c` 强调定点并写结论；交点/切点用 `sn-pulse`。
- 示例（第 2 卡）：`l_1:y=x+1` 与 `l_2:y=2x+1` 都过 `P(0,1)`，斜率从 1 增大到 2 时直线变陡。

### 3.3 立体几何

- 思路：用等轴测/斜二测投影画立体图（正面 + 向右上方偏移的深度向量）；**可见棱实线、被遮挡棱虚线**；再画截面、辅助线或辅助平面；最后标垂直/平行/角度符号与结论。
- 画法：同一个坐标网格，正面点 `A,B,C,D` 加偏移量得到 `A1,B1,C1,D1`；面的填充用 `fill-opacity="0.16"` 左右的强调色；截面用 `<path ... Z>` 闭合。
- 动画：`sn-step-a` 显示原立体与顶点标签，`sn-step-b` 显示截面/辅助平面，`sn-step-c` 显示标注与结论；如需旋转，用 `sn-spin`（`transform-box:fill-box` 已配置）。
- 示例（第 3 卡）：正方体 `ABCD-A_1B_1C_1D_1` 中依次显示原立方体、半透明截面 `△AB_1D_1`、结论「截面 AB1D1」。

### 3.4 函数与高数（以割线逼近切线为例）

- 思路：坐标轴 + 函数曲线 → 定点 `P` 与割线 → 让 `Q` 逼近 `P`，或直接展示三步快照 → 切线/极限结果。
- 画法：按函数公式采点生成 `<polyline>`；割线、切线分别用不同颜色和线型；动点、切点用圆点 + 文字标注。
- 动画：`sn-step-a` 画曲线与 `P`，`sn-step-b` 画割线 `PQ` 与 `Q(2,4)`，`sn-step-c` 画切线 `l` 并脉冲强调 `P`；结论写成 $\lim_{x\to 1}\dfrac{x^2-1}{x-1}=2$ 或 $f'(1)=2$。
- 示例（第 4 卡）：$y=x^2$ 上 `Q(2,4)` 趋近 `P(1,1)`，割线斜率从 3 趋近切线斜率 2。
- 同类可复用模式：极限/导数用「割线→切线」三步；定积分用「分割矩形逐步填满曲边梯形」；参数方程用「参数变化前后两条曲线叠加 + 交点脉冲」。

## 4. 生成一份 AI 笔记

1. 打开首页右上角「AI」，选择附件（或输入文字），写清笔记语言和补充要求；
2. 默认提示词已包含 LaTeX 规则、例题折叠和上述四类动画模板；
3. 生成后先预览（公式已由 KaTeX 渲染），点「确认导入」写入本地笔记；
4. 手动导入：右下角「＋ → 设置 → 导入 AI 生成的 HTML 笔记」，可直接选 `templates/ai-note-template.html` 或 `templates/math-animation-templates.html` 测试。
