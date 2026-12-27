# studynote

> A local-first study-notes Android app with Material 3 Expressive UI, AI-generated notes rendered with bundled KaTeX (LaTeX), collapsible worked-example cards, math animation templates, and Quark Drive HTML sync/sharing.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
![Android 8+](https://img.shields.io/badge/Android-8%2B-3ddc84)

[中文说明](README.md) · [Download APK](https://github.com/chengxixian/studynote/releases/latest) · [AI templates & animation guide](templates/animation-guide.md)

![studynote note with LaTeX](docs/screenshots/studynote-note.png)

## Highlights

- **Local-first notes**: subjects, chapters, cards, mastery progress, search, filters, JSON backup, HTML import/export.
- **AI-generated notes**: upload PDF, PPT/PPTX, images, video, audio, DOCX, XLSX, or plain text to an online OpenAI-compatible vision API; preview the generated HTML before importing. No model weights are bundled or downloaded by the app.
- **LaTeX everywhere**: formulas use `$...$` / `$$...$$`, rendered offline by bundled KaTeX 0.19.4 (MIT).
- **Collapsible examples**: `<details class="example-box">` shows only the question until tapped, then reveals the answer, explanation and optional animation.
- **Math animation templates**: `details.sn-demo` with `sn-step-a/b/c`, `sn-move`, `sn-pulse`, `sn-spin`; templates for plane geometry, analytic geometry, solid geometry and calculus/functions in `templates/`.
- **Quark Drive sync & sharing**: per-chapter HTML files, version history, conflict copies, share links, and link detection/transfer/import flow.
- **Prompt includes templates**: the default AI prompt ships a canonical HTML template and animation guidance.
- **Consistent with the app theme**: templates reuse existing app classes (`eq-box`, `formula-grid`/`formula-chip`, `err-row`/`err-loc`/`wrong`/`right`, `svg-wrap`, `sn-demo`, `example-box`) and theme tokens (`var(--primary)`, `var(--error)`, `var(--tertiary)`, `currentColor`) — no hardcoded hex colors, inline styles, or custom CSS.

## AI helper

The `ai/` FastAPI helper extracts attachment content (PDF text/pages, PPT/PPTX, Office files, images, video frames + speech transcription) and forwards it to an OpenAI-compatible API. It never installs a local LLM.

Configure `STUDYNOTE_MODEL_URL`, `STUDYNOTE_MODEL`, and optionally `STUDYNOTE_MODEL_KEY` via environment variables or a private `online.env` file under `STUDYNOTE_AI_HOME` (default `D:/tool/studynote-ai`). Then run `pwsh ./ai/start.ps1` and `adb reverse tcp:18763 tcp:18763`. The Android app can also call any HTTPS OpenAI-compatible endpoint directly from its AI settings.

## Build

Requirements: JDK 17, Android SDK platform 35 / build-tools 36.0.0, PowerShell 7; Node 24 for rebuilding `sync/`. Run `pwsh ./build.ps1`. The first build generates a local signing key under `$HOME/.android/studydock-release` (override via `STUDYNOTE_KEYSTORE_DIR`); keys are never committed. KaTeX assets are flattened into `assets/` to work around a Windows `aapt2` subdirectory asset path issue.

## License

GPL-3.0. See [LICENSE](LICENSE). Third-party components (KaTeX MIT, Quark Note Sync MIT, Lucide ISC, DOMPurify Apache-2.0/MPL-2.0, qrcode/dijkstrajs MIT) retain their own licenses in `assets/` and `sync/THIRD_PARTY_NOTICES`.
