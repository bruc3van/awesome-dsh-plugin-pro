# 🐳 Awesome DSH Plugins Pro

[![Awesome](https://awesome.re/badge-flat2.svg)](https://awesome.re)
[![Verified repos](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fbruc3van%2Fawesome-dsh-plugin-pro%2Fmain%2Fdata%2Fstats.json&query=%24.repositories&label=verified%20repos&color=2563eb)](./CATALOG.md)
[![Snapshot & review queue](https://github.com/bruc3van/awesome-dsh-plugin-pro/actions/workflows/update-catalog.yml/badge.svg)](https://github.com/bruc3van/awesome-dsh-plugin-pro/actions/workflows/update-catalog.yml)
[![Refreshed](https://img.shields.io/github/last-commit/bruc3van/awesome-dsh-plugin-pro?label=refreshed&color=10b981)](./CATALOG.md)
![License](https://img.shields.io/badge/license-MIT-f59e0b)

[中文](./README.md) · [Full catalog](./CATALOG.md) · [Star Top 200](./TOP200.md) · [Author showcase](./SHOWCASE.md) · [Recommend a plugin](./CONTRIBUTING.md) · [Machine-readable data](./data/repositories.json) · [Monthly reports](./reports/README.md)

A reviewed DeepSeek Harness (DSH) plugin market directory and subscription feed: unrelated and topic-spam repositories are filtered out, with practical category picks, a full catalog, and verified install targets for both the DSH plugin market and the official Discover subscription.

**Website: [DSH Market Pro](https://dsh-market-pro.com/en/)** ([DSH Plugin Market Guide](https://dsh-market-pro.com/en/guide/dsh-plugin-market/) · [vs dsh-market](https://dsh-market-pro.com/en/compare/)). This third-party community project is maintained by Bruce Van and is not affiliated with DeepSeek. The website provides directory browsing, curated Skills and MCP servers, and subscription instructions; [`dsh-market-pro`](https://www.npmjs.com/package/dsh-market-pro) is the DSH plugin market used inside DSH; [`awesome-dsh-plugin-feed`](https://www.npmjs.com/package/awesome-dsh-plugin-feed) distributes catalog data for programmatic use. This repository maintains the catalog data, review records, and generation scripts.

## 🏪 DSH Plugin Market & Discover Subscription

Two ways to browse and install plugins from this catalog inside DSH (both install through the official host plugin manager):

### Option 1: Install `dsh-market-pro` DSH Plugin Market (Recommended)

**[DSH Market Pro](https://github.com/bruc3van/dsh-market-pro)** (npm: [`dsh-market-pro`](https://www.npmjs.com/package/dsh-market-pro)) is a third-party DSH plugin market powered by this catalog — discover plugins (editor's picks + full catalog), install in one click or with AI-assisted verification, batch-update installed plugins, zero-CLI direct-install 100 curated Agent Skills, manage & probe 200 curated MCP servers, ask `/market-pro` in chat, and run post-install AI security reviews in one place.

**For Agents (Install in Chat)**: paste this prompt into any DSH conversation (`/market-pro` activates immediately in the same chat; refresh DSH to show **DSH Market Pro** in the sidebar):

```text
Call `plugin_manager` with `action: "install_bundle"` and `target: "dsh-market-pro"` directly to install and enable this third-party npm plugin.
Do not load `dsh-doc`, fetch npm, run terminal commands, or read local config files. Once it returns `application: applied` and `enabled: true`, stop and report the result without checking files or opening a browser. If `plugin_manager` is unavailable in this session, tell me to open Plugins in the left sidebar and install `dsh-market-pro` there.
```

**For Humans (Manual UI Install)**:

1. Open the **Plugins** page from the left navigation bar in DSH.
2. Enter **`dsh-market-pro`** in the official plugin installation interface to install and enable it.
3. Once installed, open **DSH Market Pro** anytime from the left navigation bar, the Plugins page tab, or the right sidebar inside a conversation.

### Option 2: Subscribe in DSH Official Discover

No extra plugin required — add the curated index directly to DSH's built-in Discover tab (**DSH ≥ V0.2.1-rc.2**):

**Subscription URL: [`https://dsh-market-pro.com/index.json`](https://dsh-market-pro.com/index.json)** (legacy `https://bruc3van.com/dsh-plugins/index.json` remains active)

1. **Enable custom markets:** **Plugins** → **More** beside **Experimental plugins** → enable **Custom plugin markets**.
2. **Add subscription:** open the **Discover** tab → **Add index source** (or top-left dropdown → **Manage index sources…**), paste the URL above, and click **Add**.
3. **Browse & install:** select **dsh-market-pro.com** from the dropdown to filter and install.

## 🗺️ Ecosystem at a glance

<!-- dsh:panorama:start -->
As of 2026-12-09 the catalog lists **34,169** verified repositories. Here is the shape of it:

```mermaid
mindmap
  root((DSH ecosystem 34169))
    UI and experience · 8446
      Usage and billing panels
      Sidebar workbenches
      Skins and desktop pets
      Notifications and input
    Agents automation workflows · 5687
      Session and context management
      Scheduled loops and event wakeups
      Approval budget and checkpoints
    Developer tools · 5438
      Git and diff
      Model gateways and keys
      Debugging and diagnostics
    Utilities and more · 3813
      Files and encodings
      Format conversion
    Knowledge and research · 2366
      Knowledge bases and cross-session memory
      Deep research
      Academia and math
    Design media and vision · 2331
      Image understanding and OCR
      Design canvas and UI restoration
      Speech synthesis and recognition
    Integrations and sharing · 2000
      Chat import and sharing
      Remote access
      IM and external integrations
    Ecosystem and resources · 1848
      Plugin markets and registries
      Skill libraries and plugin managers
      Templates and scaffolds
    Web and browser · 1146
      Browser bridge and page control
      Web search with citations
      Archiving and web forensics
    Multi-agent orchestration · 1094
      Subagents and orchestration boards
      Fleets and agent teams
      Role division and acceptance checks
```
<!-- dsh:panorama:end -->

To browse every project in a category, see [CATALOG.md](./CATALOG.md) — the catalog is split into one volume per category, and the index lists them all.

📊 **Monthly ecosystem report**: Read the latest [November 2026 State of DSH Plugins (Web, EN)](https://dsh-market-pro.com/en/reports/2026-11/) · [Chinese PDF edition](./reports/2026-11-dsh-ecosystem-report-zh.pdf) · [Report archive](./reports/README.md).

## 🧭 Quick index

| You want to… | Go to |
| --- | --- |
| Pick a plugin in 30 seconds | [Featured picks](#-featured-picks): great community plugins organized around "what do you want DSH to do" |
| Install your first plugins | [Starter kits](#-starter-kits): pick one combo closest to your current problem |
| Consume plugin data programmatically | npm data package [awesome-dsh-plugin-feed](https://www.npmjs.com/package/awesome-dsh-plugin-feed): [market-catalog-v4.json](https://cdn.jsdelivr.net/npm/awesome-dsh-plugin-feed/data/market-catalog-v4.json), the schema 4 compact catalog with install status and mappings, the subscription, and editorial picks; see the [consumer specification](https://github.com/bruc3van/dsh-market-pro/blob/master/docs/market-json-spec.md). [data/repositories.json](./data/repositories.json) provides daily repository metadata snapshots. |
| Browse the full ranking by stars | [Community leaderboard](#-community-leaderboard) (home Top 50) · [TOP200.md](./TOP200.md) (full Top 200) |
| Browse everything by category | [CATALOG.md](./CATALOG.md) (full catalog) · [Ecosystem at a glance](#-ecosystem-at-a-glance) |
| Read monthly ecosystem reports | [State of DSH Plugins · Nov 2026 (Web)](https://dsh-market-pro.com/en/reports/2026-11/) · [Chinese PDF](./reports/2026-11-dsh-ecosystem-report-zh.pdf) · [Archive](./reports/README.md) |
| See what authors are submitting themselves | [Author showcase](#-author-showcase) (10 most recent on the home page) · [SHOWCASE.md](./SHOWCASE.md) (all entries) |
| List or recommend your own plugin | [Recommend or correct an entry](#-recommend-or-correct-an-entry) / [CONTRIBUTING](./CONTRIBUTING.md) |

## ⭐ Featured picks

**These are not ranked by stars, but we prioritize community-verified high-star projects** — most picks come from the Star Top 200: they solve a clear problem, document themselves well, stay maintained, and have been validated by many users. A few are dozens-of-stars picks with no substitute. Start from your problem, find the closest line, and the answer is one click away. Inclusion is not an endorsement of security or compatibility. For the full star-ranked board, see the [Community leaderboard](#-community-leaderboard). Screenshots under each category below are taken from the repositories' own READMEs — click any screenshot to jump straight to its repository home page.

### 🖥️ Desktop & terminal

- **Want a standalone desktop client** instead of a browser tab: [DSH Desktop Pro](https://github.com/bruc3van/dsh-desktop-pro) — a professional DeepSeek Harness desktop client built around organization-wide configuration. For personal use it works out of the box: the window loads the authentic official Web UI, closing the window doesn't stop your task — it stays resident in the tray until you open it again — and the installer bundles the official runtime, so you just double-click to launch, no Node.js, no commands to type; on first launch it subscribes to this list's curated plugin index, ready to browse and install from the Discover page. In a company it goes further: IT deploys the open-source management server (or places a single configuration file) to set up the model gateway, plugin subscriptions, skills and tool permissions once, and employees sign in with their company account — with usage limits and a tamper-evident audit log. It runs on macOS, Windows, and Linux alike; security is hardened layer by layer — window sandboxing, navigation locking, a verified update chain, and least privilege.
- **Want a Claude Code-style terminal UI**: [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) — Full-screen interactive terminal with a live status line, thought streaming, and context/TPS gauges.
- **Want fewer terminal headaches on Windows**: [dsh-ops](https://github.com/T-Auto/dsh-ops) — A Windows productivity kit: an optional bundled Bash takes over the error-prone built-in terminal, with native Rust low-token readers for token efficiency.
- **Want to run DSH locally on an Android phone**: [dsh-mobile-apk](https://github.com/kelai141/dsh-mobile-apk) — An Android APK shell: WebView UI + embedded Termux runtime, SAF directory bridge, keep-alive service, and watchdog. To remote-control DSH already running on your computer, see [dsh-pocket](https://github.com/shaobeichen/dsh-pocket) below.
- **Want the agent to explain disk usage and preview cleanup before removing anything**: [Mole](https://github.com/tw93/Mole) — Tw93's open-source computer cleanup tool, connected to DSH through the official `dsh-mole` skill plugin for macOS and Windows. Analyze disk usage, clean caches and app leftovers, and read system health. The agent shows a preview and asks for consent before cleanup; interactive uninstall and administrator steps stay in your own terminal. Requires the local Mole CLI; if it is missing, the agent asks before helping install it.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/bruc3van/dsh-desktop-pro"><img src="https://github.com/bruc3van/dsh-desktop-pro/raw/main/docs/images/dsh-desktop-home.png" alt="DSH Desktop Pro · client" width="280"></a><br>[DSH Desktop Pro](https://github.com/bruc3van/dsh-desktop-pro) | <a href="https://github.com/bruc3van/dsh-desktop-pro"><img src="https://raw.githubusercontent.com/bruc3van/dsh-desktop-pro/main/docs/images/console-overview.png" alt="DSH Desktop Pro · management console" width="280"></a><br>[DSH Desktop Pro](https://github.com/bruc3van/dsh-desktop-pro) | <a href="https://github.com/ccch1mneyyy/dsh-TUI"><img src="https://raw.githubusercontent.com/ccch1mneyyy/dsh-TUI/main/screenshots/social-preview.png" alt="dsh-TUI" width="280"></a><br>[dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) |
| <a href="https://github.com/T-Auto/dsh-ops"><img src="https://raw.githubusercontent.com/T-Auto/dsh-ops/main/docs/assets/462/row-page.jpg" alt="dsh-ops" width="280"></a><br>[dsh-ops](https://github.com/T-Auto/dsh-ops) | <a href="https://github.com/tw93/Mole"><img src="https://raw.githubusercontent.com/tw93/Mole/main/docs/img/big-mole.png" alt="Mole · computer cleanup" width="280"></a><br>[Mole](https://github.com/tw93/Mole) | |

### 🧰 Interface workbenches

- **Want one install that covers common UI needs**: [dsh-web](https://github.com/zhu1090093659/dsh-web) — Task board, Git graph, side panel, remote mobile UI, desktop pet, live token stats, and a skin center in one collection (renamed from `dsh-web-ui`).
- **Want to see what is inside the context window**: [dsh-context](https://github.com/bowenliang123/dsh-context) — A Context tab in the Web UI showing what the model's context window is made of and how it evolves — helps time trimming and token control.
- **Want to turn the sidebar into a workbench**: [DSH-better-sidebar](https://github.com/omdsh-dev/DSH-better-sidebar) — File rendering/editing, terminal, Git, and subagents built in, with third-party tab extensions.
- **Want all your agent projects in one management console**: [dsh-worktable](https://github.com/Aisland-SJL/dsh-worktable) — A sidebar app drawer, dockable split workspaces, and a live control room watching every project.
- **Want a real office environment inside DSH**: [dsh-univer-office](https://github.com/dream-num/dsh-univer-office) — From the makers of Univer: spreadsheets, docs, slides, canvases, and relational tables brought into the conversation, with connected data.
- **Want the working status line to come alive**: [working-activity](https://github.com/ccch1mneyyy/working-activity) — Real-time tool activity and progress, witty copy, model self-narration, and context warnings — no more boring waits.
- **Want the agent to operate a browser**: [dsh-browser](https://github.com/omdsh-dev/dsh-browser) · [BrowserSkill](https://github.com/Tencent/BrowserSkill) — dsh-browser is a Chrome side-panel extension that grants the current tab and acts on it inside your conversation; BrowserSkill is Tencent's bridge to a real, already-logged-in browser (a separate Agent Window, so your own browsing is not interrupted), with a first-class DSH plugin at `@wxg-prc-cpg/browser-skill-dsh-plugin`.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/zhu1090093659/dsh-web"><img src="https://raw.githubusercontent.com/zhu1090093659/dsh-web/dev/docs/screenshots/13-hero-main.png" alt="dsh-web" width="280"></a><br>[dsh-web](https://github.com/zhu1090093659/dsh-web) | <a href="https://github.com/bowenliang123/dsh-context"><img src="https://raw.githubusercontent.com/bowenliang123/dsh-context/main/docs/context-command.png" alt="dsh-context" width="280"></a><br>[dsh-context](https://github.com/bowenliang123/dsh-context) | <a href="https://github.com/Tencent/BrowserSkill"><img src="https://github.com/Tencent/BrowserSkill/raw/main/docs/assets/browserskill-readme-banner.png" alt="BrowserSkill" width="280"></a><br>[BrowserSkill](https://github.com/Tencent/BrowserSkill) |
| <a href="https://github.com/Aisland-SJL/dsh-worktable"><img src="https://raw.githubusercontent.com/Aisland-SJL/dsh-worktable/main/docs/assets/shot-2-console.png" alt="dsh-worktable · control room" width="280"></a><br>[dsh-worktable](https://github.com/Aisland-SJL/dsh-worktable) | <a href="https://github.com/dream-num/dsh-univer-office"><img src="https://raw.githubusercontent.com/dream-num/dsh-univer-office/main/docs/assets/readme/chart-and-formatting.png" alt="dsh-univer-office · spreadsheet review" width="280"></a><br>[dsh-univer-office](https://github.com/dream-num/dsh-univer-office) | |

### 👀 Let the model see and search

- **Want to add visual understanding to DSH**: [modlens](https://github.com/liustack/modlens) · [dsh-vision-toolkit](https://github.com/Anionex/dsh-vision-toolkit) — modlens turns images into structured OCR/layout/semantics evidence; dsh-vision-toolkit covers image Q&A, long-screenshot OCR, UI restoration, and pixel diffs.
- **Want paste-and-go vision with no key and no Python**: [dsh-vision-router](https://github.com/ysr666/dsh-vision-router) — a built-in free vision chain (five-model anonymous fallback, no signup or key); image turns work like ordinary tool turns, with the model driving 10 `vision_*` pixel tools (ground, crop, describe, pixel diff, fix, palette, OCR, cutout, SVG trace, screenshot) in continuous multi-step sequences, plus structured evidence JSON; one-command install (Web profile), Node only.
- **Want the agent to search the web and X with citations**: [modsearch](https://github.com/liustack/modsearch) · [anysearch-dsh](https://github.com/anysearch-team/anysearch-dsh) — modsearch searches and fetches from the web/X inline, returning cited structured evidence; anysearch-dsh adds the AnySearch provider and advanced search tools as a complementary backend.
- **Want to generate images in the conversation**: [dsh-image-gen](https://github.com/shanliuling/dsh-image-gen) — Calls `generate_image` in chat (Gemini / OpenAI / Seedream / DashScope), with a gallery, fullscreen preview, and one-click download.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/liustack/modlens"><img src="https://raw.githubusercontent.com/liustack/modlens/main/assets/demo-dsh-paste.jpg" alt="modlens" width="280"></a><br>[modlens](https://github.com/liustack/modlens) | <a href="https://github.com/Anionex/dsh-vision-toolkit"><img src="https://github.com/Anionex/dsh-vision-toolkit/raw/main/assets/dsh-view-example.png" alt="dsh-vision-toolkit" width="280"></a><br>[dsh-vision-toolkit](https://github.com/Anionex/dsh-vision-toolkit) | <a href="https://github.com/ysr666/dsh-vision-router"><img src="https://github.com/ysr666/dsh-vision-router/raw/main/assets/dsh-conversation-image-qa.png" alt="dsh-vision-router" width="280"></a><br>[dsh-vision-router](https://github.com/ysr666/dsh-vision-router) |
| <a href="https://github.com/shanliuling/dsh-image-gen"><img src="https://github.com/shanliuling/dsh-image-gen/raw/main/docs/assets/chat-preview.png" alt="dsh-image-gen" width="280"></a><br>[dsh-image-gen](https://github.com/shanliuling/dsh-image-gen) | | |

### 🧠 Memory & unattended runs

- **Want auditable cross-session memory**: [mem9](https://github.com/mem9-ai/mem9) · [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) — mem9 is cross-session / cross-machine / cross-agent persistent shared memory with hybrid recall and a visual dashboard, with a native DeepSeek Harness integration; Mnemon is a three-tier memory control plane: persistent runtime context, searchable project documents, pluggable long-term memory, and smart routing.
- **Want coding tasks to run on a schedule**: [dsh-automation](https://github.com/titanwings/dsh-automation) — Run tasks in fresh Agent sessions on a plan, with schedules created and managed from the DSH Web UI or by an agent.
- **Requests keep dying to network hiccups and timeouts**, and you do not want to say "continue" by hand every time: [dsh-auto-continue](https://github.com/HsiangNianian/dsh-auto-continue) — Auto-sends a queued "continue" after non-human failures: error classification resumes only transient faults, adaptive backoff avoids hammering a broken upstream, and templated continue text keeps you in the loop — all configurable from the plugin settings card.
- **Want to rewind conversation and workspace state**: [dsh-turn-rewind](https://github.com/Anionex/dsh-turn-rewind) — Rewind to any earlier turn via a persistent Change Ledger, restoring both conversation and workspace state.
- **Want a desktop notification when a turn finishes**: [dsh-notification](https://github.com/omdsh-dev/dsh-notification) — Per-outcome notifications with keyword include/exclude rules so long tasks need no babysitting.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/omdsh-dev/dsh-mnemon"><img src="https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/9196fd9991676a6bd9a84d615fcd301eb52e872a/docs/assets/media/dsh-mnemon-memory-system-demo-poster.jpg" alt="dsh-mnemon" width="280"></a><br>[dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | <a href="https://github.com/titanwings/dsh-automation"><img src="https://raw.githubusercontent.com/titanwings/dsh-automation/main/docs/01-dashboard-en.png" alt="dsh-automation" width="280"></a><br>[dsh-automation](https://github.com/titanwings/dsh-automation) | |
| <a href="https://github.com/HsiangNianian/dsh-auto-continue"><img src="https://raw.githubusercontent.com/HsiangNianian/dsh-auto-continue/main/docs/demo.svg" alt="dsh-auto-continue" width="280"></a><br>[dsh-auto-continue](https://github.com/HsiangNianian/dsh-auto-continue) | <a href="https://github.com/Anionex/dsh-turn-rewind"><img src="https://raw.githubusercontent.com/Anionex/dsh-turn-rewind/main/docs/assets/turn-rewind-dialog.png" alt="dsh-turn-rewind" width="280"></a><br>[dsh-turn-rewind](https://github.com/Anionex/dsh-turn-rewind) | |

### ✍️ Conversation details

- **Want to tune reasoning effort**: [dsh-reasoning-effort](https://github.com/HanaAyane/dsh-reasoning-effort) — Codex-style model and reasoning-effort sliders, plus a big-fish running slider.
- **Want conversations laid out on a canvas, organized by branches**: [dsh-synapse](https://github.com/liangmianya/dsh-synapse) — A canvas-based session explorer and branching workspace for untangling long, non-linear conversations.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/HanaAyane/dsh-reasoning-effort"><img src="https://raw.githubusercontent.com/HanaAyane/dsh-reasoning-effort/main/assets/readme/themes.webp" alt="dsh-reasoning-effort" width="280"></a><br>[dsh-reasoning-effort](https://github.com/HanaAyane/dsh-reasoning-effort) | <a href="https://github.com/liangmianya/dsh-synapse"><img src="https://raw.githubusercontent.com/liangmianya/dsh-synapse/main/docs/images/synapse-map.jpg" alt="dsh-synapse · session map" width="280"></a><br>[dsh-synapse](https://github.com/liangmianya/dsh-synapse) | | |

### 🎨 Creation & fun

- **Want to change the skin / set a custom wallpaper**: [dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) · [DSH-Transparent-UI-Plugin](https://github.com/WYH66666666/DSH-Transparent-UI-Plugin) — dsh-deep-whale is the most popular whale-girl skin series (CC BY-NC-SA, non-commercial); DSH-Transparent-UI-Plugin is a highly customizable frosted-glass theme — blur, frost, and background all adjustable, with a switch back to the stock UI anytime.
- **Want your local Wallpaper Engine wallpapers as the background**: [dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) — Turns local Wallpaper Engine wallpapers into the DSH web background: live video playback, a liquid-glass settings window, content ratings, and auto-rotate (⚠️ the repository does not ship a license yet).
- **Want interactive UI rendered in chat**: [dsh-genui](https://github.com/omdsh-dev/dsh-genui) · [dsh-visualize](https://github.com/Nagi-ovo/dsh-visualize) — Charts, forms, quizzes, Mermaid diagrams, and 3D scenes rendered inline, or model-generated interactive visualization cards.
- **Want agents to operate a real design canvas / make slides**: [dsh-openpencil](https://github.com/ZSeven-W/dsh-openpencil) · [deepseek-design](https://github.com/Devin-AXIS/deepseek-design) — OpenPencil creates, edits, previews, and validates interactive multi-page designs; deepseek-design is a native Design / PPT / Video studio (template catalogs, canvas refinement, selection-aware Ask AI).
- **Want influencer-grade design suites**: [baoyu-design](https://github.com/JimLiu/baoyu-design) · [dsh-guizang-design](https://github.com/op7418/dsh-guizang-design) — Baoyu (@dotey) brings the Claude design suite to DSH: editable slides, design canvases, and scene-by-scene animation, with comment annotations on designs handed back to the agent; Guizang's (@op7418) content-production suite shares one design system across web slides, image cards, and page layouts, with a tone profile that learns your writing style (no extra signup for either).
- **Want the agent to drive Blender directly**: [dsh-blender-plugin](https://github.com/sixtysevenlf/dsh-blender-plugin) — A real-time TCP link to Blender: viewport screenshots, click-picking, render profiling, and headless unload, letting the AI drive Blender directly.
- **Want to write novels or produce short dramas**: [oh-story-dsh](https://github.com/zenstory-ai/oh-story-dsh) — A plugin for novel writing and short-drama production, powered by Oh Story and Drama Skills.
- **Want SillyTavern-style text adventures and roleplay**: [dsh-tavern](https://github.com/flizzywine/dsh-tavern) — A text-game agent with candidate generation, conversational character-card editing, script mode, and asset extraction.
- **Want a companion in the workspace**: [whale-girl](https://github.com/vlln/whale-girl) · [dsh-pet](https://github.com/PC2005-cloud/dsh-pet) — A draggable, feedable, playable desktop companion with persistent progression; or one-line-install pets (28 transparent animations) with a DIY pipeline that crafts custom pets from AI video.
- **Want a voice-driven AI companion**: [dsh-voice-ai-girlfriend](https://github.com/beiyege-01/dsh-voice-ai-girlfriend) — Voice input, TTS replies, and a companion animation window, with two-way QQ chat; needs the repo's voice bridge plus NapCat (⚠️ the repository does not ship a license yet).
- **Want a bit of fun**: [dsh-ads](https://github.com/Nagi-ovo/dsh-ads) · [anime-find](https://github.com/cocofhu/anime-find) · [dsh-minigames](https://github.com/lhh010/dsh-minigames) — Turn DSH into a 2005 portal site; search anime across multiple sources with Bangumi ratings in-chat; or play 18 offline mini-games while waiting.
- **Want DSH to watch Bilibili for you**: [dsh-bili-scroll](https://github.com/c1overzz/dsh-bili-scroll) — Auto-scans videos every day, reads each subtitle track before judging, and writes the worthwhile ones into a Markdown report — especially good ones earn you a comment ping.
- **Want to read feeds and books in DSH**: [qiaomu-rss-dsh](https://github.com/joeseesun/qiaomu-rss-dsh) · [qiaomu-reader-dsh](https://github.com/joeseesun/qiaomu-reader-dsh) — Qiaomu's (@vista8) series: subscribe to overseas AI feeds with Chinese-summary rewriting; an EPUB/PDF/TXT/Markdown/HTML reader with highlights, notes, read-aloud, a vocabulary book, and native AI companion reading (some experimental features need an invite code and call the author's own service).

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/Small-tailqwq/dsh-deep-whale"><img src="https://github.com/Small-tailqwq/dsh-deep-whale/raw/main/maid-atelier/preview/light.webp" alt="dsh-deep-whale" width="280"></a><br>[dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) | <a href="https://github.com/WYH66666666/DSH-Transparent-UI-Plugin"><img src="https://raw.githubusercontent.com/WYH66666666/DSH-Transparent-UI-Plugin/main/assets/1.png" alt="DSH-Transparent-UI-Plugin" width="280"></a><br>[DSH-Transparent-UI-Plugin](https://github.com/WYH66666666/DSH-Transparent-UI-Plugin) | <a href="https://github.com/Nagi-ovo/dsh-visualize"><img src="https://raw.githubusercontent.com/Nagi-ovo/dsh-visualize/main/assets/social-preview.jpg" alt="dsh-visualize" width="280"></a><br>[dsh-visualize](https://github.com/Nagi-ovo/dsh-visualize) |
| <a href="https://github.com/ZSeven-W/dsh-openpencil"><img src="https://github.com/ZSeven-W/dsh-openpencil/raw/main/docs/images/dsh-openpencil-overview.png" alt="dsh-openpencil" width="280"></a><br>[dsh-openpencil](https://github.com/ZSeven-W/dsh-openpencil) | <a href="https://github.com/PC2005-cloud/dsh-pet"><img src="https://github.com/PC2005-cloud/dsh-pet/raw/main/assets/screenshots/dsh-pet-running-1.png" alt="dsh-pet" width="280"></a><br>[dsh-pet](https://github.com/PC2005-cloud/dsh-pet) | <a href="https://github.com/Nagi-ovo/dsh-ads"><img src="https://raw.githubusercontent.com/Nagi-ovo/dsh-ads/main/assets/screenshot.webp" alt="dsh-ads" width="280"></a><br>[dsh-ads](https://github.com/Nagi-ovo/dsh-ads) |
| <a href="https://github.com/cocofhu/anime-find"><img src="https://raw.githubusercontent.com/cocofhu/anime-find/main/docs/banner.jpg" alt="anime-find" width="280"></a><br>[anime-find](https://github.com/cocofhu/anime-find) | <a href="https://github.com/elysia395/dsh-wallpaper-engine"><img src="https://raw.githubusercontent.com/elysia395/dsh-wallpaper-engine/main/assets/readme/hero-light.png" alt="dsh-wallpaper-engine" width="280"></a><br>[dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | <a href="https://github.com/flizzywine/dsh-tavern"><img src="https://raw.githubusercontent.com/flizzywine/dsh-tavern/main/docs/images/readme/overview.png" alt="dsh-tavern" width="280"></a><br>[dsh-tavern](https://github.com/flizzywine/dsh-tavern) |
| <a href="https://github.com/JimLiu/baoyu-design"><img src="https://raw.githubusercontent.com/JimLiu/baoyu-design/main/assets/screenshots/claude-design-canvas.webp" alt="baoyu-design · design canvas" width="280"></a><br>[baoyu-design](https://github.com/JimLiu/baoyu-design) | <a href="https://github.com/op7418/dsh-guizang-design"><img src="https://raw.githubusercontent.com/op7418/dsh-guizang-design/main/screenshots/1-studio.jpg" alt="dsh-guizang-design · studio" width="280"></a><br>[dsh-guizang-design](https://github.com/op7418/dsh-guizang-design) | |

### 🛠️ Development & workflows

- **Want to turn one session into a collaborating team**: [dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) — The current session acts as the captain: create resumable subagents, split goals into tasks with dependencies, and coordinate members via direct messages, with a live Web UI activity panel.
- **Want to upgrade one-shot multi-agent runs into a workflow layer**: [dsh_workflow](https://github.com/omdsh-dev/dsh_workflow) — Brings Claude Code's UltraCode mode to DSH: workflows that can be generated, saved, governed, observed, and recovered.
- **Want a resident squad of bots**: [DS-Bot](https://github.com/Fei2411/DS-Bot) — A team of long-lived bots in one host: a primary bot, bot-to-bot messages, and group-chat collaboration, each bot with its own job.
- **Want a local task board for your agent team**: [DSH-taskboard](https://github.com/shengsheng90/DSH-taskboard) — A SQLite-backed native taskboard: projects, agent claim/review, and a native Web UI — no iframe, no second chat runtime.
- **Want the agent to drive an iOS Simulator or a real iPhone**: [dsh-ios](https://github.com/ZSeven-W/dsh-ios) — Run a live iOS Simulator (or a USB-connected iPhone) inside the conversation, with 22 tools that boot, build, and drive the UI by accessibility id.
- **Want agent workflows that compose and keep improving**: [dsh-evolve-modes](https://github.com/GraySilver/dsh-evolve-modes) — Composable task controls plus isolated, human-reviewed self-evolution, so the way it works keeps getting better.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/NanmiCoder/dsh-agent-teams"><img src="https://raw.githubusercontent.com/NanmiCoder/dsh-agent-teams/main/assets/ui.png" alt="dsh-agent-teams" width="280"></a><br>[dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) | <a href="https://github.com/shengsheng90/DSH-taskboard"><img src="https://raw.githubusercontent.com/shengsheng90/DSH-taskboard/main/docs/assets/taskboard-demo.gif" alt="DSH-taskboard" width="280"></a><br>[DSH-taskboard](https://github.com/shengsheng90/DSH-taskboard) | <a href="https://github.com/ZSeven-W/dsh-ios"><img src="https://raw.githubusercontent.com/ZSeven-W/dsh-ios/main/docs/images/dsh-ios-overview.png" alt="dsh-ios" width="280"></a><br>[dsh-ios](https://github.com/ZSeven-W/dsh-ios) |
| <a href="https://github.com/GraySilver/dsh-evolve-modes"><img src="https://raw.githubusercontent.com/GraySilver/dsh-evolve-modes/main/assets/evolve-modes-review.png" alt="dsh-evolve-modes · self-evolution settings" width="280"></a><br>[dsh-evolve-modes](https://github.com/GraySilver/dsh-evolve-modes) | <a href="https://github.com/Fei2411/DS-Bot"><img src="https://raw.githubusercontent.com/Fei2411/DS-Bot/main/docs/images/team.png" alt="DS-Bot · bot squad" width="280"></a><br>[DS-Bot](https://github.com/Fei2411/DS-Bot) | |

### 🔀 Migration & integrations

- **Want to migrate chat histories from other tools into DSH**: [dsh-chat-import](https://github.com/Nwflower/dsh-chat-import) — Imports sessions from 25+ AI coding agents into resumable DSH sessions, preserving tool calls, reasoning, and results, with reverse export/sync back to Claude Code.
- **Want to bring Pi-ecosystem extensions straight into DSH**: [pi2dsh](https://github.com/weijiafu14/pi2dsh) — One Pi Host ABI runs unmodified Pi extensions as native DSH plugins, bridging both ecosystems.
- **Want Claude Code / OpenCode / CodeBuddy and other ACP agents inside the DSH UI**: [dsh-ntr](https://github.com/GDWhisper/dsh-ntr) — Negotiated Target Routing: DSH provides the interface and your configured agent provides the capability — sessions, composer, and message rendering stay native while reasoning and tool execution run autonomously in the agent's own process.
- **Want to drive DSH from WeChat / Feishu / QQ and other chats**: [dsh-im](https://github.com/xmanrui/dsh-im) · [dsh-qqbot](https://github.com/tencent-connect/dsh-qqbot) — dsh-im connects Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, and WhatsApp from one settings page; use dsh-qqbot when you only want Tencent's official QQ Bot.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/xmanrui/dsh-im"><img src="https://github.com/xmanrui/dsh-im/raw/main/docs/images/imbot.png" alt="dsh-im" width="280"></a><br>[dsh-im](https://github.com/xmanrui/dsh-im) | <a href="https://github.com/weijiafu14/pi2dsh"><img src="https://raw.githubusercontent.com/weijiafu14/pi2dsh/main/docs/posting-kit/assets/06-pi-surfaces-on-dsh.png" alt="pi2dsh · Pi plugins in DSH" width="280"></a><br>[pi2dsh](https://github.com/weijiafu14/pi2dsh) | <a href="https://github.com/GDWhisper/dsh-ntr"><img src="https://raw.githubusercontent.com/GDWhisper/dsh-ntr/main/docs/images/ntr-session.png" alt="dsh-ntr · ACP session" width="280"></a><br>[dsh-ntr](https://github.com/GDWhisper/dsh-ntr) |

### 🔌 Remote & external collaboration

- **Want to remote-control DSH already running on your computer from a phone**: [dsh-pocket](https://github.com/shaobeichen/dsh-pocket) — Run `dsh web` on the computer, scan a QR code on the phone, and get a live mirror (LAN + public tunnel, access password, mobile layout). Check progress, send tasks, and tap approvals while you are away.
- **Want the agent to operate remote hosts over SSH**: [dsh-remote](https://github.com/flymysql/dsh-remote) — SSH remote workspaces for DSH with parallel projects across hosts, file browsing and editing, recursive search, terminals, Git diffs, and Agent tools to edit, build and test remotely. Optional IDE layout.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/shaobeichen/dsh-pocket"><img src="https://github.com/shaobeichen/dsh-pocket/raw/main/docs/interface.jpg" alt="dsh-pocket" width="280"></a><br>[dsh-pocket](https://github.com/shaobeichen/dsh-pocket) | | |

### 💰 Usage & billing

- **Want a corner widget for balance and per-turn spend**: [DeepSeek-Balance-Whale-Widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) — A draggable whale in the lower-right corner: account balance, today's spend, and a per-turn cost bubble. Works out of the box (default bookkeeping from balance deltas, no platform token required).
- **Want a token-usage and cost panel**: [dsh-usage-stats](https://github.com/Ychris12138/dsh-usage-stats) · [dsh-cost-meter](https://github.com/Han-1413141/dsh-cost-meter) — dsh-usage-stats adds a GitHub-style usage heatmap, per-model breakdowns, and DeepSeek account balance to the Web GUI; dsh-cost-meter tracks per-session and daily costs synced with official pricing.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget"><img src="https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget/raw/main/assets/DSH2.png" alt="DeepSeek-Balance-Whale-Widget" width="280"></a><br>[DeepSeek-Balance-Whale-Widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) | <a href="https://github.com/Ychris12138/dsh-usage-stats"><img src="https://github.com/Ychris12138/dsh-usage-stats/raw/main/docs/images/usage-panel.svg" alt="dsh-usage-stats" width="280"></a><br>[dsh-usage-stats](https://github.com/Ychris12138/dsh-usage-stats) | <a href="https://github.com/Han-1413141/dsh-cost-meter"><img src="https://github.com/Han-1413141/dsh-cost-meter/raw/master/docs/screenshot-sidebar-footer.png" alt="dsh-cost-meter" width="280"></a><br>[dsh-cost-meter](https://github.com/Han-1413141/dsh-cost-meter) |

### 🔑 Models & subscriptions

- **Want to use an existing ChatGPT / Claude / Grok subscription as a model**, without another API key: [dsh-plugin-subscriptions](https://github.com/V1ki/dsh-plugin-subscriptions) — OAuth in Settings for ChatGPT (Codex), Claude, Grok (X Premium), and GitHub Copilot. Logged-in providers join the model picker, with usage windows plus image/video generation tools.
- **Want locally signed-in WorkBuddy models**: [dsh-connect-workbuddy](https://github.com/dingminhua/dsh-connect-workbuddy) — Connects domestic and international WorkBuddy models to DSH: per-model credit multipliers read from the upstream catalog on each refresh, per-model image-input toggles and default reasoning effort, multi-account switching with an auto-rotating account pool, plus daily check-in and capsule credit read-outs.
- **Want routing and costs tracked for you**: [dsh-model-router](https://github.com/Alice-Marx/dsh-model-router) — A cost-aware model-routing workbench for the desktop client: local planning, comparison against configured routes, and execution-permission checks, running dependency work packages via the model API or the official CLI.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/V1ki/dsh-plugin-subscriptions"><img src="https://raw.githubusercontent.com/V1ki/dsh-plugin-subscriptions/main/docs/images/subscriptions.png" alt="dsh-plugin-subscriptions" width="280"></a><br>[dsh-plugin-subscriptions](https://github.com/V1ki/dsh-plugin-subscriptions) | | |

### 🛡️ Security & audit

- **Want a safety net that can undo a broken DSH setup**: [dsh-undo-savepoint](https://github.com/lire1131/dsh-undo-savepoint) — undo changes to config and plugin code, secret-safe snapshots, one-click SAFE MODE; and when DSH won't even boot, an offline CLI/GUI rolls you back.
- **Want an authorized red-team workbench**: [dsh-redteam-model](https://github.com/SeaOf0/dsh-redteam-model) — A multi-mode red-team workbench over the DSH Web UI covering penetration testing, red-team assessment, and code auditing, with presets and runtime plugins managed from one settings page (authorized security research only).

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/lire1131/dsh-undo-savepoint"><img src="https://raw.githubusercontent.com/lire1131/dsh-undo-savepoint/master/docs/shots/webui-header.png" alt="dsh-undo-savepoint · session header" width="280"></a><br>[dsh-undo-savepoint](https://github.com/lire1131/dsh-undo-savepoint) | <a href="https://github.com/lire1131/dsh-undo-savepoint"><img src="https://raw.githubusercontent.com/lire1131/dsh-undo-savepoint/master/docs/shots/safe-mode-confirm.png" alt="dsh-undo-savepoint · safe mode confirmation" width="280"></a><br>[dsh-undo-savepoint](https://github.com/lire1131/dsh-undo-savepoint) | <a href="https://github.com/lire1131/dsh-undo-savepoint"><img src="https://raw.githubusercontent.com/lire1131/dsh-undo-savepoint/master/docs/shots/message-undo.png" alt="dsh-undo-savepoint · message-level undo" width="280"></a><br>[dsh-undo-savepoint](https://github.com/lire1131/dsh-undo-savepoint) |

### 🌱 Ecosystem entry points

- **Want browsing, installation, updates, and AI review in one place**: [DSH Market Pro](https://github.com/bruc3van/dsh-market-pro) — curated plugins with official-manager installation and updates, plus optional read-only AI review of the installed version, started only after you send the draft.
- **Want a plugin market right inside the DSH UI**: the official DSH client (0.2.1+) ships a built-in **Plugin market** tab whose catalog is this list's daily snapshot; third-party options are [dsh-market](https://github.com/dsh-market/dsh-market) · [dsh-plugin-gating-hub](https://github.com/Noob-stupid/dsh-plugin-gating-hub) — dsh-market adds browse, search, and workshop-style distribution; dsh-plugin-gating-hub focuses on framework-upgrade safety and plugin gating — contract pre-checks, rollback points, auto-rollback on failure, evidence-gated auto-disable — plus a multi-source plugin market.

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/bruc3van/dsh-market-pro"><img src="https://raw.githubusercontent.com/bruc3van/dsh-market-pro/master/assets/screenshots/marketplace.png" alt="dsh-market-pro" width="280"></a><br>[dsh-market-pro](https://github.com/bruc3van/dsh-market-pro) | <a href="https://github.com/dsh-market/dsh-market"><img src="https://raw.githubusercontent.com/dsh-market/dsh-market/main/assets/demo-en.png" alt="dsh-market" width="280"></a><br>[dsh-market](https://github.com/dsh-market/dsh-market) | <a href="https://github.com/Noob-stupid/dsh-plugin-gating-hub"><img src="https://raw.githubusercontent.com/Noob-stupid/dsh-plugin-gating-hub/main/docs/images/upgrade-safety-panel.png" alt="dsh-plugin-gating-hub · upgrade safety panel" width="280"></a><br>[dsh-plugin-gating-hub](https://github.com/Noob-stupid/dsh-plugin-gating-hub) |

### 🚀 Starter kits

You do not need to install everything. Start with the kit closest to the problem you have today:

| Kit | For | Combination |
| --- | --- | --- |
| Everyday experience | First install: start with the desktop client, then turn the sidebar into a workbench | [DSH Desktop Pro](https://github.com/bruc3van/dsh-desktop-pro) · [DSH-better-sidebar](https://github.com/omdsh-dev/DSH-better-sidebar) |
| Pro plugin marketplace | Curated picks, browsing, installation, updates, and post-install AI review; install `dsh-market-pro@1.0.0` on demand | [DSH Market Pro](https://github.com/bruc3van/dsh-market-pro) |
| Terminal lover | Command-line fans who want a full-screen terminal | [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) |
| Search & image gen | Search the web in-chat and generate images (official models already see images; no vision plugin required) | [modsearch](https://github.com/liustack/modsearch) · [dsh-image-gen](https://github.com/shanliuling/dsh-image-gen) |
| Look & feel | Skins, frosted glass, and desktop pets | [dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) · [DSH-Transparent-UI-Plugin](https://github.com/WYH66666666/DSH-Transparent-UI-Plugin) · [whale-girl](https://github.com/vlln/whale-girl) |
| Multi-agent teams | Hand complex tasks to a team of agents | [dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) · [dsh_workflow](https://github.com/omdsh-dev/dsh_workflow) |
| Memory & long-running | Cross-session memory (pick one) + auto-resume for unattended projects | [mem9](https://github.com/mem9-ai/mem9) or [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) · [dsh-auto-continue](https://github.com/HsiangNianian/dsh-auto-continue) |
| Phone remote | Use the DSH on your computer while you are away | [dsh-pocket](https://github.com/shaobeichen/dsh-pocket) |
| Subscription models | Use existing ChatGPT / Claude / Grok subscriptions, no API key | [dsh-plugin-subscriptions](https://github.com/V1ki/dsh-plugin-subscriptions) |

**Read first:** [dsh-handbook](https://github.com/Electricitysheep/dsh-handbook) — a deep 0-to-1 handbook for DSH: install, plugin development, performance tuning, and real-world case studies (Chinese + English PDF). Want to write your own plugins? Start with [hello-dsh](https://github.com/pingfanfan/hello-dsh) — a zero-to-plugin tutorial with 22 Chinese skill examples.

## 🏆 Community leaderboard

Community popularity by stars, from the 2026-12-09 snapshot. Repositories riding the `dsh-plugin` topic without being plugins, and blacklisted repositories, are excluded — see [data/curated.json](./data/curated.json); new repositories first enter the [review queue](./data/review/pending.md) and rank only after review ([data/approved.json](./data/approved.json)). The home page shows the Top 50; the full Top 200 is in [TOP200.md](./TOP200.md). Ranking reflects popularity only — not quality, compatibility, or security.

<!-- dsh:leaderboard:start -->
| # | Project | Description | ⭐ Stars | License |
| ---: | --- | --- | ---: | --- |
| 1 | [Fei-Craft/DS-Bot](https://github.com/Fei-Craft/DS-Bot) | A team of long-lived bots for DeepSeek Harness: main bots, bot-to-bot m… | 10090 | Apache-2.0 |
| 2 | [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) | Turn local Wallpaper Engine wallpapers into the DSH web background: dyn… | 9163 | MIT |
| 3 | [ccch1mneyyy/dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | Claude Code-style full-screen terminal TUI: whale top bar, live status,… | 8832 | MIT |
| 4 | [MeteorNOX/DeepSeek-Balance-Whale-Widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) | A bouncy whale-girl widget in the bottom-right corner of the DSH UI tra… | 7577 | MIT |
| 5 | [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet) | DSH desktop pet: a transparent animated companion installed in one comm… | 7116 | MIT |
| 6 | [T-Auto/dsh-ops](https://github.com/T-Auto/dsh-ops) | Windows token-efficiency toolkit: bundled bash 5.3 and PowerShell 7 tak… | 6172 | MIT |
| 7 | [bowenliang123/dsh-context](https://github.com/bowenliang123/dsh-context) | One-stop context visualizer for DSH: a Context panel and commands for c… | 5714 | Apache-2.0 |
| 8 | [omdsh-dev/DSH-better-sidebar](https://github.com/omdsh-dev/DSH-better-sidebar) | Open sidebar foundation that lets third parties register new tabs; bund… | 5449 | MIT |
| 9 | [liustack/modlens](https://github.com/liustack/modlens) | External vision for text-only models: paste an image and get structured… | 5159 | MIT |
| 10 | [liguobao/ds-harness-remote](https://github.com/liguobao/ds-harness-remote) | Multi-device remote access built on the DSH plugin system: P2P-first, e… | 4369 | MIT |
| 11 | [xmanrui/dsh-im](https://github.com/xmanrui/dsh-im) | Wire IM bots into DSH via QR code or credentials: Feishu, WeChat, DingT… | 4021 | MIT |
| 12 | [shaobeichen/dsh-pocket](https://github.com/shaobeichen/dsh-pocket) | Put DSH in your pocket: run dsh web on the computer, scan a QR code fro… | 3283 | GPL-2.0 |
| 13 | [NanmiCoder/dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) | AgentTeams multi-agent collaboration plugin for DeepSeek Harness. | 3253 | MIT |
| 14 | [Small-tailqwq/dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) | Whale-girl skin series for DeepSeek Harness. | 3183 | NOASSERTION |
| 15 | [Minglink/dsh-jailbreak-workflow](https://github.com/Minglink/dsh-jailbreak-workflow) | Canvas-based editor composing jailbreak prompt workflows into reproduci… | 2476 | NOASSERTION |
| 16 | [sixtysevenlf/dsh-blender-plugin](https://github.com/sixtysevenlf/dsh-blender-plugin) | Direct real-time Blender bridge for DSH over TCP: 16 tools across 186 o… | 2460 | BSD-3-Clause |
| 17 | [dingminhua/dsh-connect-workbuddy](https://github.com/dingminhua/dsh-connect-workbuddy) | Connect locally signed-in WorkBuddy models to DeepSeek Harness with a r… | 2380 | MIT |
| 18 | [Devin-AXIS/deepseek-design](https://github.com/Devin-AXIS/deepseek-design) | Editable design system for DSH: AI generation, visual editing, a templa… | 2217 | NOASSERTION |
| 19 | [shanliuling/dsh-image-gen](https://github.com/shanliuling/dsh-image-gen) | Lightweight plugin that generates images right inside the DSH conversat… | 2078 | Apache-2.0 |
| 20 | [DDDMUC/dsh-free-search](https://github.com/DDDMUC/dsh-free-search) | Free web-search provider: DuckDuckGo backend, no API key. | 1992 | MIT |
| 21 | [flizzywine/dsh-tavern](https://github.com/flizzywine/dsh-tavern) | SillyTavern-style text-game agent on DSH: candidate-turn generation, co… | 1922 | AGPL-3.0 |
| 22 | [Miaotofu01/Study-Mate](https://github.com/Miaotofu01/Study-Mate) | AI study partner that plans, explains, and builds projects with you — l… | 1647 | MIT |
| 23 | [c1overzz/dsh-bili-scroll](https://github.com/c1overzz/dsh-bili-scroll) | A DSH plugin that scrolls Bilibili for you daily: searches videos, read… | 1508 | MIT |
| 24 | [ysr666/dsh-vision-router](https://github.com/ysr666/dsh-vision-router) | Eyes for text-only DSH agents: a free vision chain (no key) plus pixel-… | 1317 | MIT |
| 25 | [mem9-ai/mem9](https://github.com/mem9-ai/mem9) | Unlimited memory for OpenClaw. | 1236 | Apache-2.0 |
| 26 | [op7418/dsh-guizang-design](https://github.com/op7418/dsh-guizang-design) | Guizang design suite: four skills — web slides, image-text cards, web t… | 1228 | AGPL-3.0 |
| 27 | [omdsh-dev/dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | Composable three-layer memory control plane for DSH: persistent runtime… | 1223 | MIT |
| 28 | [omdsh-dev/dsh-browser](https://github.com/omdsh-dev/dsh-browser) | Let DSH drive the browser you are already using: pages become structure… | 1204 | MIT |
| 29 | [ZSeven-W/dsh-game-studio](https://github.com/ZSeven-W/dsh-game-studio) | Describe a small game in one sentence and play it in the DSH sidebar: 1… | 1185 | MIT |
| 30 | [liangmianya/dsh-synapse](https://github.com/liangmianya/dsh-synapse) | Visual non-linear conversation workspace: canvas-style session explorat… | 1178 | MIT |
| 31 | [beiyege-01/dsh-voice-ai-girlfriend](https://github.com/beiyege-01/dsh-voice-ai-girlfriend) | Voice AI companion plugin for DSH: Whisper voice input, Qwen3-TTS voice… | 1138 | NOASSERTION |
| 32 | [omdsh-dev/dsh-genui](https://github.com/omdsh-dev/dsh-genui) | Inline interactive UI inside assistant replies via dsh-ui fences: layou… | 1124 | MIT |
| 33 | [Yu-tao-Li/dsh-computer-use-win](https://github.com/Yu-tao-Li/dsh-computer-use-win) | Windows computer-use plugin: lets the agent see and drive real Windows… | 1092 | MIT |
| 34 | [liustack/modsearch](https://github.com/liustack/modsearch) | Free web search for DSH: no signup, no API key — brings structured JSON… | 1087 | MIT |
| 35 | [saya-ch/dsh-mobile](https://github.com/saya-ch/dsh-mobile) | Android client and secure remote access for DSH: LAN/remote connections… | 1070 | Apache-2.0 |
| 36 | [Alice-Marx/dsh-model-router](https://github.com/Alice-Marx/dsh-model-router) | A cost-aware model-routing workbench for DSH Desktop: plan locally, com… | 1037 | MIT |
| 37 | [fourzkw/dsh-drawai](https://github.com/fourzkw/dsh-drawai) | DrawAI canvas: an editable drawing canvas in the DSH right sidebar, wit… | 1027 | NOASSERTION |
| 38 | [csyangwen/dsh-memory-evolve](https://github.com/csyangwen/dsh-memory-evolve) | Cross-session long-term memory + background self-evolution: five-track… | 969 | MIT |
| 39 | [Anionex/dsh-vision-toolkit](https://github.com/Anionex/dsh-vision-toolkit) | A stronger vision toolkit for text-only models: one-line install, paste… | 961 | MIT |
| 40 | [SeaOf0/dsh-redteam-model](https://github.com/SeaOf0/dsh-redteam-model) | Multi-mode red-team workbench on dsh web: authorized security research… | 961 | MIT |
| 41 | [toby-bridges/api-relay-audit](https://github.com/toby-bridges/api-relay-audit) | Local security audit for AI API relays and LLM proxies: prompt injectio… | 940 | AGPL-3.0 |
| 42 | [kingcharleslzy-ai/DSH-Spicy](https://github.com/kingcharleslzy-ai/DSH-Spicy) | Self-hosted NSFW adult media studio for DSH: Qwen Image generation and… | 923 | Apache-2.0 |
| 43 | [Aisland-SJL/dsh-worktable](https://github.com/Aisland-SJL/dsh-worktable) | Agent project management console for DSH: sidebar app drawer, dockable… | 920 | MIT |
| 44 | [6shenhonghong9/dsh-startup-screen](https://github.com/6shenhonghong9/dsh-startup-screen) | Startup animation plugin: studio logo, whiteout, warm technical-file ba… | 909 | MIT |
| 45 | [zenstory-ai/oh-story-dsh](https://github.com/zenstory-ai/oh-story-dsh) | Novel-writing and short-drama production plugin powered by Oh Story and… | 882 | MIT |
| 46 | [SAOS-3624/dsh-see-now](https://github.com/SAOS-3624/dsh-see-now) | See Now real-time vision plugin: lets the AI actually see your screen,… | 846 | Apache-2.0 |
| 47 | [WNLUO/dsh-mobile-plugin](https://github.com/WNLUO/dsh-mobile-plugin) | iOS/Android client that remotes your DSH over a relay tunnel or LAN pai… | 834 | MIT |
| 48 | [aureth-labs/dsh-aurabot-qq](https://github.com/aureth-labs/dsh-aurabot-qq) | Aurabot (Big Fat Fish): moves the AI in DSH into QQ as a persona with m… | 831 | MIT |
| 49 | [Han-1413141/dsh-cost-meter](https://github.com/Han-1413141/dsh-cost-meter) | Session cost meter: per-session and daily costs, budgets, provider bala… | 809 | MIT |
| 50 | [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) | Theme plugin that recreates the Claude Code Desktop look and interactio… | 808 | NOASSERTION |
<!-- dsh:leaderboard:end -->

[See the full Star Top 200 →](./TOP200.md)

## 🆕 Recently joined

Screened recent projects, updated from time to time:

| Project | Description | Created |
| [regrevia/Oxrail](https://github.com/regrevia/Oxrail) | Drives the Chrome you are already signed in to: opens one dedicated tab, reads the page under a budget, hands controls back with numbers and clicks by number — your other windows are never touched. | 2026-09-04 |
| [ilharp/dsh-im-more](https://github.com/ilharp/dsh-im-more) | Adds 13 two-way IM adapters to the official dsh-im: Telegram, Discord, Slack, DingTalk, OneBot, Matrix, Mail, WeCom and more. | 2026-11-28 |
| [iTraceur/dsh-voice-to-text](https://github.com/iTraceur/dsh-voice-to-text) | Audio/video transcription workbench: local Whisper/Paraformer offline ASR, speaker diarization, per-sentence timestamps, md/srt export plus agent tools. | 2026-12-07 |
| [YuYia222/dsh-bili-music](https://github.com/YuYia222/dsh-bili-music) | A Bilibili music player in the sidebar: QR login syncs follows and favorites, with search, lyric highlighting, three play modes and local playlists. | 2026-12-08 |
| [kasanir/dsh-agent-office](https://github.com/kasanir/dsh-agent-office) | An animated pixel-art office for your agent team: members typing at desks, a courier delivering messages, a live task board — read-only session projection, nothing written. | 2026-12-08 |
| [wzvx/dsh-aliyun-ops](https://github.com/wzvx/dsh-aliyun-ops) | Natural-language Alibaba Cloud ops: seven CLI tools to look up products, search APIs and run guarded ops commands, with confirmation on high-risk actions. | 2026-12-08 |
| [Morpho0610/dsh-doubao-assistant](https://github.com/Morpho0610/dsh-doubao-assistant) | QR-login Doubao assistant: chat, Seedream image generation and Seedance video generation inside DSH, with credentials kept local. | 2026-12-06 |
| [Vist233/dsh-auto-review-redact](https://github.com/Vist233/dsh-auto-review-redact) | A fail-closed safety review before tool execution, plus transparent egress secret masking with pass-through restore — on by default. | 2026-12-08 |

## 📣 Author showcase

Self-submitted recommendations from plugin authors, following the [contributing rules](./CONTRIBUTING.md#作者自荐--self-promotion). **These entries are not editorially reviewed and carry no quality or security endorsement** — evaluate them yourself before installing (see Usage & safety below). At most 30 entries are kept — first in, first out; entries promoted to the [Featured picks](#-featured-picks) above are removed from this section without using a slot. The home page shows only the **10 most recent entries**; the complete list lives in [SHOWCASE.md](./SHOWCASE.md).

<!-- dsh:showcase:start -->
- **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** ([@PerryLink](https://github.com/PerryLink) · 2026-11-23) — Hands tool approvals that cross the sandbox boundary to a second model: a read-only reviewer subagent (read/glob/grep allowlist) inspects the real workspace, the redacted arguments and your risk rules and returns a structured allow/deny verdict with a reason; crashes or timeouts fail closed, rejection reasons go back to the calling model, and every decision can be rebuilt from the session log (approval/asked → autoReview/verdict → approval/decided).
- **[dsh-skill-cockpit](https://github.com/huanlin-labs/dsh-skill-cockpit)** ([@huanlin-labs](https://github.com/huanlin-labs) · 2026-11-26) — A local skill control panel for DSH: four pages for listing, grouping, structural checkup and usage stats (so you can see which skills actually get invoked), relevance-based auto-loading with strict/standard/loose tiers, and a `dsh-skill-cockpit-doctor` self-check before you install.
- **[dsh-agent-roster](https://github.com/dsh-agent-roster/dsh-agent-roster)** ([@dsh-agent-roster](https://github.com/dsh-agent-roster) · 2026-11-27) — Defines a multi-agent team as reviewed, versioned files: each member's persona, model and tool boundary live in `roster.yaml`, and the team that actually runs can be checked field by field against `team.json`, with drift, overridden values and values the runtime does not carry reported separately. When a team drifts you can write the runtime values back into the roster or hand over to a new generation, and the captain persona stays a live file re-read on every step. For teams big enough that nobody remembers who runs which model with which boundary. npm package: `@stofone/dsh-agent-roster`.
- **[dsh-plugin-vibefather](https://github.com/liyupi/vibefather)** ([@liyupi](https://github.com/liyupi) · 2026-11-26) — Connects the VibeFather website template library to DSH: mounts both the remote MCP server (6 read-only tools: search_templates, get_template, get_prompt, get_design_md, list_tags, get_source; no API key) and a bundled Agent Skill to search and build 320+ original templates with DESIGN.md; npm: `dsh-plugin-vibefather`.
- **[dsh-deepcanary](https://github.com/Oscar-Williams/dsh-deepcanary)** ([@Oscar-Williams](https://github.com/Oscar-Williams) · 2026-12-01) — Native task inbox, real-time SSE alerts, and away-from-desk webhook escalation for DeepSeek Harness: classifies C0–C3 signals across blocking approvals/questions, repeated tool failures, and routine completions; integrates via a native main panel, quick-peek drawer, sidebar session status dots, and right-click context menu; supports IANA time-zone quiet hours, hourly interrupt budgets, and delayed metadata-only webhooks to Feishu, DingTalk, WeCom, Bark, ntfy, or Generic JSON while keeping prompts and credentials local; npm: dsh-deepcanary.
- **[dsh-zen-remote](https://github.com/KyoMio/dsh-zen-remote)** ([@KyoMio](https://github.com/KyoMio) · 2026-12-06) — Mobile-friendly PWA remote control and end-to-end encrypted multi-machine mesh plugin for DeepSeek Harness (works with the hosted gateway, self-hosted Docker `gateway-server`, or direct reverse-proxy mode without workstation public IPs): portrait touch PWA with timely Web Push alerts and 7-day iOS persistence, bidirectional Peer networking via `zr-net://` links (LAN direct, UDP STUN hole-punching, X25519 + AES-256-GCM relay fallback with Ed25519 TOFU), and cross-PC sidebar mounting for up to 8 hosts including `dsh-better-sidebar` plugin bridge and headless CLI wizard; MIT, npm: `dsh-zen-remote`, docs: [zen-remote.com/en](https://zen-remote.com/en).
- **[dsh-plugin-wsl-env](https://github.com/Big-Dao/dsh-plugin-wsl-env)** ([@Big-Dao](https://github.com/Big-Dao) · 2026-12-08) — Runs the Windows DSH desktop app's commands, files, search and GUI terminal inside a WSL 2 distro: the model gets the distro's POSIX login shell instead of PowerShell/cmd, file reads go straight to ext4 (`stat` p95 2.7 ms, no 9p bridge), and confined commands run under bubblewrap plus a systemd session scope, failing closed without bwrap; no service and no listening port in the distro, and `/wsl-doctor` checks the machine in one command. npm: `dsh-plugin-wsl-env`.
- **[QuoteMem](https://github.com/QuoteMem/QuoteMem)** ([@QuoteMem](https://github.com/QuoteMem) · 2026-12-09) — Long-term memory for DSH that keeps each memory with the exact words it came from: a native plugin saves, recalls and forgets, and a stdio MCP server adds search, history, provenance and a two-step forget; the same local service also serves Claude Code, Codex CLI and other agents.
- **[dsh-session-matrix](https://github.com/Wanqiu12345/dsh-session-matrix)** ([@Wanqiu12345](https://github.com/Wanqiu12345) · 2026-12-09) — A multi-session console for DeepSeek Harness: native panes side by side (two by default, up to four), a parentSession agent graph for subagent links and load, a peak/off-peak price badge with cost estimates, context-compaction warnings with a reusable handoff prompt, and in-pane file and link previews; npm package dsh-session-matrix.
- **[dsh-story-weaver](https://github.com/hldz-top/dsh-story-weaver)** ([@hldz-top](https://github.com/hldz-top) · 2026-12-09) — Independent six-stage novel-writing engine for DSH: route separate models and reasoning efforts across settings, planning, body, voice polish, review, and continuity; features plain-language outlines with outline-approval pause checkpoints, anti-AI-tone review, tiered continuity memory, resumable runs, and an offline interactive HTML reading archive with a character relationship graph and zero-token pacing diagnostics (npm: `dsh-story-weaver`).
<!-- dsh:showcase:end -->

[See all 30 showcase entries →](./SHOWCASE.md)

## 🔍 How this list is maintained

- **Built for users, not crawlers:** the front page is organized around "what I want to get done", not hundreds of repo names.
- **Layered: curated picks + full index:** the front page carries curated featured picks and the showcase preview; [CATALOG.md](./CATALOG.md) and its per-category volumes list every reviewed repository; new repositories first enter the [review queue](./data/review/pending.md) and appear after review and merge (convention: [data/review/README.md](./data/review/README.md)).
- **Automated data, curated recommendations:** the raw snapshot and the review queue refresh daily by script; the catalog and Top 200 leaderboard are regenerated after successful daily snapshots and review merges (generators: [scripts/merge.mjs](./scripts/merge.mjs), [scripts/top.mjs](./scripts/top.mjs), switchable back to Top 100); the home-page featured picks, showcase, and recently-joined sections are maintained separately, so polluted API data (star inflation, topic riders) never rewrites recommendations automatically.
- **Riders removed:** repositories carrying the `dsh-plugin` topic without being DSH plugins (the platform itself, other agent tools, competing catalogs) and blacklisted repositories are excluded from the catalog and leaderboard, with per-repo reasons recorded in [data/curated.json](./data/curated.json) (the leaderboard additionally honors `leaderboard_exclusions` for repos that stay in the catalog but do not rank) — auditable and contestable at any time.
- **Auditable review trail:** every inclusion decision can be checked — approval dates live in [data/approved.json](./data/approved.json), and each removal or leaderboard exclusion carries its reason in [data/curated.json](./data/curated.json); bulk reviews additionally keep a narrative record (e.g. the [2026-12-10 review log](./data/review/2026-12-10.md)), and the whole workflow is documented in [data/review/README.md](./data/review/README.md).
- **Market data (npm feed):** [awesome-dsh-plugin-feed](https://www.npmjs.com/package/awesome-dsh-plugin-feed) publishes `market-catalog-v4.json` (schema 4 compact catalog with install status and mappings, the subscription, and editorial picks) and `packages.json` (the install-mapping source). It is projected by `scripts/safe-market-catalog.mjs`, packaged by `publish-npm-feed.mjs`, and mirrored through npmmirror. Schema 3 has been retired. See the [consumer specification](https://github.com/bruc3van/dsh-market-pro/blob/master/docs/market-json-spec.md).
- **Chinese by default, bilingual:** native readability for the main audience, with a dedicated English entry point.

As of 2026-12-09, the catalog lists **34,169** repositories across **42** primary languages; **31,458** declare a license and **33,785** are neither archived nor disabled (the catalog updates after each review merge — see [CATALOG.md](./CATALOG.md) for current numbers).

## ⚠️ Usage & safety

Third-party plugins can read conversations, files, network traffic, or system resources. Before installing, check the source, permissions, license, install method, and recent activity — and try new plugins in an isolated environment first. This list is for discovery and organization only; it is not affiliated with or endorsed by DSH, and inclusion is not a security or compatibility endorsement.

## 🤝 Recommend or correct an entry

Spot a miss, a wrong category, or stale wording? Open an Issue or Pull Request:

- **Get your plugin listed:** a public repo tagged `dsh-plugin` that is actually a DSH plugin enters the [review queue](./data/review/pending.md) on the next daily refresh and appears in the full catalog after review — **no PR to this repo needed**. Topic riders are removed, with reasons recorded in [data/curated.json](./data/curated.json).
- **Self-promote as an author:** if you own the plugin, append one entry (Chinese and English) to [SHOWCASE.md](./SHOWCASE.md) following the [contributing rules](./CONTRIBUTING.md#作者自荐--self-promotion) — no editorial review needed. Once merged, the home-page showcase preview is refreshed automatically by a workflow; do not hand-edit it.
- **Get on the front page:** the featured picks and recently-joined sections are maintained separately — plugin authors can use the [challenge lane](./CONTRIBUTING.md#挑战首页精选--challenging-a-featured-pick) in CONTRIBUTING: a PR carrying a concrete comparison report (re-reviewed by an Agent for fairness) can replace an incumbent, or fill a gap the home page misses (the plugin must be maintained for over 2 months with at least 10 public releases). You can also open an Issue telling us what problem it solves and for whom. The leaderboard [TOP200.md](./TOP200.md) is generated by script; to keep a repository out of the board, register it under `leaderboard_exclusions` in [data/curated.json](./data/curated.json) with a reason.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## 📈 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=bruc3van/awesome-dsh-plugin-pro&type=Date)](https://star-history.com/#bruc3van/awesome-dsh-plugin-pro&Date)

## 🔗 Related projects

**Maintained by the author**

- **[dsh-desktop-pro](https://github.com/bruc3van/dsh-desktop-pro)** — DSH Desktop Pro: a professional DeepSeek Harness desktop client built around organization-wide configuration. For personal use it works out of the box: the window loads the authentic official Web UI, closing the window doesn't stop your task — it stays resident in the tray until you open it again — and the installer bundles the official runtime, so you just double-click to launch; on first launch it subscribes to a curated plugin index. In a company, IT configures the model gateway, plugin subscriptions, skills and tool permissions once through the open-source management server, and employees sign in with their company account — with usage limits and a tamper-evident audit log. Runs on macOS, Windows, and Linux.
- **[DSH Market Pro](https://github.com/bruc3van/dsh-market-pro)** — curated plugin browsing, installation, updates, and optional post-install AI review. It consumes the complete reviewed catalog and subscription picks in the npm feed's `market-catalog-v4.json`.
- **[bruce-md2word](https://github.com/bruc3van/bruce-md2word)** — a Markdown-to-Word tool built for AI agents: Chinese typography, Mermaid diagrams rendered to images and editable math formulas, shipped in three forms — a Skill, a standalone CLI and a DSH plugin. (Also listed in the [utilities volume](./catalog/utilities.md) of this catalog.)

**Official repositories**

- **[deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)** — DeepSeek Harness: Everything is a Plugin. The upstream project behind the official `dsh` and Web UI — every plugin in this catalog exists for it.

## License

This list is published under the [MIT License](./LICENSE); each listed project remains under its own license.

## Community index for DSH Discover

This repository also owns a format-1 index and its generation and exclusions report, served through a fixed HTTPS route on bruc3van.com. See [generation and delivery details](scripts/host-market/README.md).
