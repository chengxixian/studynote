# studynote

> 本地优先的学科笔记 Android 应用：Material 3 Expressive 界面、悬浮 Dock、AI 生成笔记（内置 KaTeX 渲染 LaTeX）、例题折叠、数学演示动画模板，以及夸克网盘按章 HTML 同步与链接分享。

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
![Android 8+](https://img.shields.io/badge/Android-8%2B-3ddc84)

[English summary](README_EN.md) · [下载 APK](https://github.com/chengxixian/studynote/releases/latest) · [AI 模板与动画说明](templates/animation-guide.md)

![studynote 笔记与 LaTeX 渲染](docs/screenshots/studynote-note.png)

## 功能

- **本地笔记**：学科 / 章节 / 知识卡片、已掌握进度、搜索与类型筛选；笔记默认只保存在本机，支持 JSON 备份恢复与 HTML 导入导出。
- **Material 3 Expressive**：材质色调、悬浮胶囊 Dock 与独立「＋」、圆角按压反馈、深浅色主题、跟随主题色。
- **AI 生成笔记**：把 PDF、PPT/PPTX、图片、视频、音频、DOCX、XLSX、文本或纯文字交给线上 OpenAI 兼容视觉模型，按指定笔记语言生成可导入的 HTML；生成后先预览再确认写入。
- **LaTeX 公式**：App 内置 KaTeX 0.19.4（MIT）离线渲染，笔记正文统一用 `$...$` / `$$...$$` 书写数学公式。
- **例题折叠**：`<details class="example-box">` 默认只显示题目，点击后展开答案、解析与可选演示动画。
- **数学演示动画**：`details.sn-demo` + `sn-step-a/b/c`、`sn-move`、`sn-pulse`、`sn-spin`；内置平面几何、解析几何、立体几何、函数/高数四类模板。
- **夸克网盘同步与分享**：每章保存为 HTML，按摘要命名并保留历史版本；并发修改生成冲突副本；卡片/章节可生成夸克分享链接，收到链接后先确认、查看、转存，再预览导入。
- **默认提示词内置模板**：AI 弹窗中的默认提示词已包含标准 HTML 模板（few-shot）、LaTeX 规则、例题折叠与四类动画写法，可在「API 连接与默认提示词」中查看或修改。

## 截图

| AI 生成笔记 | 夸克链接接收 | 分享笔记 |
| --- | --- | --- |
| ![AI 弹窗](docs/screenshots/studynote-ai.png) | ![链接确认](docs/screenshots/studynote-link.png) | ![分享弹窗](docs/screenshots/studynote-share.png) |

## AI 服务（线上 OpenAI 兼容 API）

App 不内置任何模型权重，也不会下载本地模型。电脑端 `ai/` 是一个轻量 helper：负责从附件提取文字/抽帧/语音转写，再把内容转发到任意 OpenAI 兼容的视觉模型 API。

1. 安装 Python 3.11 与依赖：`pip install -r ai/requirements.txt`（需要 `ffmpeg`；语音转写需 faster-whisper 模型，可提前缓存）。
2. 准备本机私有配置 `online.env`（不要提交到 Git），放在 `STUDYNOTE_AI_HOME`（默认 `D:/tool/studynote-ai`）目录：

```dotenv
STUDYNOTE_MODEL_URL=https://your-openai-compatible.example/v1
STUDYNOTE_MODEL=your-vision-model
STUDYNOTE_MODEL_KEY=sk-...
```

也可以直接用环境变量提供这三个值（环境变量优先于 `online.env`）。`ai/start.ps1` 会拒绝在缺少 `STUDYNOTE_MODEL_URL` / `STUDYNOTE_MODEL` 时启动，避免误走本地模型。其他可选变量：`STUDYNOTE_FFMPEG`（ffmpeg 路径）、`STUDYNOTE_WHISPER`（Whisper 模型目录或名称）、`STUDYNOTE_API_KEY`（给 helper 自身加鉴权）。

3. 启动 helper：

```powershell
pwsh ./ai/start.ps1
```

4. 连接手机：`adb reverse tcp:18763 tcp:18763`（多设备时加 `-s <序列号>`）。App 内默认 API 地址为 `http://127.0.0.1:18763`；也可以直接在 App「AI → API 连接与默认提示词」里填写任意 HTTPS 地址与密钥直连，不走电脑 helper。

Helper 接收 `multipart POST /generate`：`prompt`、`instruction`、`files`（最多 6 个、合计 128 MiB）。支持格式：PDF（文字 + 页面图像采样）、PPT/PPTX（文字/表格/讲稿/部分图片）、DOCX、XLSX、TXT/MD/CSV/JSON/代码等文本、常见图片（HEIC/AVIF 自动转换）、视频（抽帧 + 语音转写）、音频转写。

## AI HTML 模板

模板同时是 App 默认提示词的一部分，也用于手动导入测试：

- [`templates/ai-note-template.html`](templates/ai-note-template.html)：标准结构范例（学科/章节 meta、三类卡片、表格、内联 SVG、LaTeX 公式块、例题折叠、演示动画）。
- [`templates/math-animation-templates.html`](templates/math-animation-templates.html)：4 张可导入例题卡，覆盖**平面几何**（圆的切线垂直于半径）、**解析几何**（斜率变化）、**立体几何**（正方体截面）、**函数/高数**（割线逼近切线）。
- [`templates/animation-guide.md`](templates/animation-guide.md)：LaTeX 规则、例题折叠写法、每类动画的构图与动画类选择说明。

模板的 HTML 结构与样式和 App 现有笔记保持同一套 M3E 风格：复用 `note-card` / `card-title` / `card-body`、`eq-box`、`formula-grid` + `formula-chip`、`err-row` + `err-loc` + `wrong` + `right`、`svg-wrap`、`sn-demo`、`example-box` 等现有类；SVG 和样式只使用 `currentColor`、`var(--primary)`、`var(--error)`、`var(--tertiary)` 等主题变量，不写死十六进制颜色、不写内联样式或自定义 CSS，因此会随 cobalt/violet/sage/rose 与深色主题自动适配。

在 App 里测试导入：右下角「＋ → 设置 → 导入 AI 生成的 HTML 笔记」，选择任一模板文件；或粘贴 HTML 源码。导入时公式会由 KaTeX 渲染，例题默认收起，展开后才显示答案与解析。

## 分享与同步（夸克网盘）

- **同步**：右上角「夸克同步」→ 扫码登录或导入加密授权码 → 预览同步 → 确认。每章一个 HTML，存放于 `/studynote/HTML`；`/studynote/versions` 记录版本；并发修改会生成「同步冲突」副本，不自动合并。
- **分享**：卡片菜单或「设置 → 分享当前章节」→「上传并生成链接」。选中笔记的 HTML 上传到 `/studynote/Shared` 并生成带提取码的链接。
- **接收**：从剪贴板或系统分享面板收到 `https://pan.quark.cn/s/...` 后，App 检测并弹出确认框；点「查看分享文件」选择文件，转存到 `/studynote/Received`，预览确认后再写入本地。
- 夸克网页接口为非官方接口，可能随服务变化；登录会话由 Android Keystore 保护；所有上传/同步/分享操作都使用你本人登录的夸克账号。
- 夸克分享页在浏览器中打开时通过 CDN 加载 KaTeX 渲染公式；App 内始终使用内置离线 KaTeX。

## 构建

环境：JDK 17、Android SDK（platform 35、build-tools 36.0.0）、PowerShell 7；修改 `sync/` 需要 Node 24（`cd sync && npm ci && npm test && npm run build`）。

```powershell
# 可选的显式路径；未设置时默认使用 D:\android-dev\jdk 与 D:\android-dev\sdk
$env:JAVA_HOME = 'D:\android-dev\jdk'
$env:ANDROID_HOME = 'D:\android-dev\sdk'

pwsh ./build.ps1
```

`build.ps1` 用 `aapt2` 编译 `res/`、打包 `assets/`、编译 `MainActivity.java` / `QuarkBridge.java` / `AiBridge.java`，用 `d8` 生成 dex，再 `zipalign` 并用 `apksigner` 签名（v2 + v3）。首次运行会在 `$HOME\.android\studydock-release` 生成签名密钥（也可用 `STUDYNOTE_KEYSTORE_DIR` 指定），**签名密钥不随源码分发**；覆盖升级必须使用同一签名。

说明：KaTeX 资源扁平化放在 `assets/` 根目录（`katex.min.js`、`katex.min.css`、`katex-auto-render.min.js`、`katex-font-*`），以避开 Windows 版 aapt2 对子目录 assets 的路径分隔符问题；`MainActivity.shouldInterceptRequest` 只放行白名单资源。

## 目录

```text
assets/            前端 HTML/CSS/JS（Material 3 Expressive 界面、AI 弹窗、KaTeX 资源）
res/               应用图标（页头同款笔记-铅笔矢量）与网络安全配置
templates/         AI 学习/导入用 HTML 模板与动画指南
ai/                FastAPI helper：附件提取 + OpenAI 兼容 API 转发
sync/              夸克同步/分享适配（含上游 Quark Note Sync MIT 代码）
MainActivity.java  WebView 壳、系统栏适配、资源白名单、文件选择与链接接收
AiBridge.java      AI 附件选择与 multipart 上传
QuarkBridge.java   夸克网页接口桥接
```

## 隐私与安全

- 笔记和 AI 配置默认存在本机 WebView 存储；除你主动调用的 AI API 和夸克网盘外，App 不发送数据。
- `online.env`、签名密钥、本地测试产物（`out/`）均被 `.gitignore` 排除；仓库与 APK 不含任何 API 密钥或签名私钥。
- 导入的 AI HTML 会经 DOMPurify 清洗（禁用脚本、事件、内联样式、外链等），公式在清洗后再由 KaTeX 渲染。
- 本应用按“现状”提供，不保证 AI 生成内容的准确性；请自行核对重要信息。

## 第三方与许可

本项目以 **GNU General Public License v3.0** 开源，全文见 [`LICENSE`](LICENSE)。

| 组件 | 用途 | 许可 |
| --- | --- | --- |
| KaTeX 0.19.4 | LaTeX 公式渲染 | MIT（`assets/katex-LICENSE.txt`） |
| Quark Note Sync（Skyone） | 夸克登录、同步、版本与分享适配 | MIT（`assets/quark-note-sync-LICENSE.txt`、`sync/THIRD_PARTY_NOTICES`） |
| Lucide | 图标 | ISC（`assets/lucide-LICENSE.txt`） |
| DOMPurify | HTML 清洗 | Apache-2.0 / MPL-2.0（`assets/purify-LICENSE.txt`） |
| qrcode / dijkstrajs | 二维码 | MIT（`assets/qrcode-LICENSE.txt`、`assets/dijkstrajs-LICENSE.txt`） |

GPL-3.0 完整对应源码即本仓库；如分发修改版，请遵守 GPL 的源码提供与相同许可要求。
