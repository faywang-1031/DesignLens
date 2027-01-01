# DesignLens

**UI/UX reviews for existing interfaces · 界面审查与视觉改版建议**

[Download v0.9.56](https://github.com/faywang-1031/DesignLens/releases/tag/v0.9.56) · [中文使用说明](#中文使用说明) · [English guide](#english-guide)

DesignLens helps you see where users get stuck, what the interface actually renders, and what to change. It reviews screenshots, recordings, URLs, or local projects. It separates measured defects from design suggestions and flags anything that still needs verification.

| Language | Skill | Download |
| --- | --- | --- |
| 中文 | [designlens-uiux-review-zh](designlens-uiux-review-zh/SKILL.md) | [中文 ZIP](https://github.com/faywang-1031/DesignLens/releases/download/v0.9.56/designlens-uiux-review-zh-v0.9.56.zip) |
| English | [designlens-uiux-review](designlens-uiux-review/SKILL.md) | [English ZIP](https://github.com/faywang-1031/DesignLens/releases/download/v0.9.56/designlens-uiux-review-v0.9.56.zip) |

## 中文使用说明

选择一种语言即可。下载对应的 ZIP，解压后把含 `SKILL.md`、`references/` 和 `scripts/` 的整个文件夹放到项目里。重新打开项目并开始新会话。

| 工具 | 中文版在项目中的位置 |
| --- | --- |
| Codex | `.agents/skills/designlens-uiux-review-zh/SKILL.md` |
| Claude Code | `.claude/skills/designlens-uiux-review-zh/SKILL.md` |

**第一次使用**　附上截图，或指向可以安全操作的本地项目。把下面的页面和任务换成自己的。

> 使用 designlens-uiux-review-zh 审查这个活动预约页面。用户需要找到合适的场次、完成预约并确认结果。请检查桌面和手机布局，区分已确认问题、待确认项和设计建议。输出审查报告、双语标注页、修复清单和整体改版的 DESIGN.md。保留原始文件。

v0.9.56 负责审查和建议。完成审查后，如需实际改版，请另行授权编码助手在副本上实施。

> 请阅读这次的 DESIGN.md、修复清单和配套参考，按 [实施说明](designlens-uiux-review-zh/references/repair-execution.md) 在项目副本中修改。保留真实内容、业务规则和主要操作。用相同视口和任务对照修改前后，交付可运行页面、对比图与未验证项。

**运行条件**　截图适合观察可见问题。需要浏览器操作与几何测量时，请准备 Node.js、脚本可加载的 Playwright 和可用的 Chromium 浏览器。生成标注页需要 Python 3。Windows 原生弹层局部截图还需要 Pillow 和前台浏览器。使用脱敏数据，分享报告前检查截图和本地路径。

## English guide

Choose one language. Extract the ZIP and copy the entire skill folder, including `SKILL.md`, `references/`, and `scripts/`, into your project. Reopen the project and start a new session.

| Tool | English entry point in your project |
| --- | --- |
| Codex | `.agents/skills/designlens-uiux-review/SKILL.md` |
| Claude Code | `.claude/skills/designlens-uiux-review/SKILL.md` |

**Start a review** with a screenshot or a local project that is safe to operate. Replace the task below with the one your users need to complete.

> Use designlens-uiux-review to review this booking page. A visitor needs to find a session, reserve a spot and confirm the booking. Review desktop and mobile layouts. Separate confirmed issues, open questions and design suggestions. Deliver a report, a bilingual annotated page, a repair list and a DESIGN.md for a full visual redesign. Leave the original files unchanged.

**Implement separately.** Version 0.9.56 reviews the interface and proposes fixes. When ready, authorize a coding assistant to implement the plan in a working copy.

> Read DESIGN.md, the repair list and the cited references. Follow the [implementation guide](designlens-uiux-review/references/repair-execution.md) to update a copy of the project. Preserve real content, business rules and core actions. Repeat the same tasks at the same viewport sizes. Deliver the working copy, before-and-after screenshots and any remaining verification gaps.

**Requirements.** Screenshots support visual review. Browser measurements require Node.js, Playwright resolvable from the scripts and a Chromium browser. The annotation builder uses Python 3. Native popup capture on Windows also needs Pillow and a foreground browser. Use sanitized test data and check screenshots and local paths before sharing reports.

