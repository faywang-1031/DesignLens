# 问题标注页(动态红线标注网页)

第 11 步交付报告时,同时生成一份**问题标注页**:一个可以直接双击打开的单文件网页,在用户实际看到的画面截图上,用红框逐条动态标出已确认问题、AI味命中项及可定位的纯审美建议,旁边列出每条问题的说明和修改建议。

它只做两件事:**指出问题在哪**,**说明问题是什么**。不展示修改后的样子,不做修改前后对比,也不修改用户的任何文件。

---

## 1. 什么时候生成

| 情况 | 怎么做 |
|---|---|
| 有渲染截图(代码或网址),并用 `locate_boxes.mjs` 按 DOM 定位红框 | **默认生成** |
| 只有截图,红框只能看图估计 | 先问用户要不要;用户要,或用户不在场时,生成并在该画面上设 `"approximate": true`,页面会显示"位置为估计"的提示 |
| 没有任何画面、无法运行 Python、用户不需要 | 不生成;在"未检查的内容"里写一句原因 |

标注已确认问题、AI味命中和可定位的纯审美建议。审美建议须对应已有画面的具体对象、观察和改法，保持“建议”类型；标注位置不将其升级为缺陷。整体评价、尚无原画面的新方案及待确认项不画框，保留在报告。

## 2. 页面长什么样

- 页面使用纯白背景。顶部保留标题、画面说明、播放、重播、全部显示和筛选，提供 English / 中文切换。
- 左侧按列表顺序播放标注，显示问题/建议或AI味标签及短标题，不按等级排序；内部键仅关联、不作为用户标签。
- 右栏依次列 UI 规范、UX 流程、视觉审美、产品功能。每条先放加粗标题，下一行用灰色括号标出子类，再将类型与蓝色主题组标签并排左对齐。建议用浅灰底，问题用红色描边，AI 味用深色底。正文各字段先放灰色名称，下一行放内容。
- 多个画面(例如桌面和移动端)时,顶部出现画面切换。
- 线型：红框均为1px细线并保留角标；问题用实线、无底色，建议用虚线；AI味属于建议，以虚线和AI味辅助标签显示。
- **尺寸标注**(3.3):聚焦到间距、内边距、外边距、元素间距、对齐、尺寸或圆角类问题时出现,画法参照 Gridray 这类设计检查工具标注布局的方式:1px 细线;间距区域画斜线填充,中间一条两端带短横的测量线和一个小数值标签;元素画虚线轮廓,下方一个"宽 × 高"标签;圆角处画一段弧线,旁边一个"r N"标签。蓝色是相关数值,红色是有问题的数值。聚焦到带尺寸标注的问题时,其他问题淡出,它自己的标签缩成问题/建议类型一个词,不挡住数字。
- 页脚固定写明:红框是标注,用来指出问题位置,不是测量结果;截图是原始画面,未做修改。

四组默认展开，标题显示当前数量和收起或展开按钮。折叠只隐藏列表，筛选和切换语言保留选择。播放或点击红框可展开对应组并定位，条目详情仍由用户控制。

## 3. 怎么生成

### 3.1 准备一个 JSON
以 `lang` 为默认语言。生成时把另一语言的标题、副标题、画面名和每条非空展示文案写进 `translations.en` 或 `translations.zh`。画面名按画面 `id`、条目按 `issues` 和 `ai_taste` 的 `id` 对应。分类和控件由生成器切换。保留原图、数值、坐标与证据含义。旧数据缺译文时显示原文并提示。

```json
{
  "title": "DesignLens 问题标注 — {页面名}",
  "subtitle": "桌面 1440 · 常规审查",
  "lang": "zh",
  "translations": {"en": {
    "title": "DesignLens redline — {page name}", "subtitle": "Desktop 1440 · standard review",
    "screens": {"desktop": "Desktop 1440"},
    "marks": {
      "R1": {"title": "Number formats differ within one group", "rule": "Like data uses consistent formatting while preserving required precision", "where": "the main figures on the 'Paid this month' and 'Revenue' cards", "impact": "one is an integer and one has two decimals, so comparing them takes extra effort", "fix": "Confirm required precision before unifying display formatting; preserve values."},
      "R2": {"title": "One row has a taller bottom padding than the others", "rule": "spacing should be the same inside one list", "where": "the second member row", "impact": "the list looks uneven", "fix": "Use the same 12 padding and corner radius as the other rows."},
      "AI1": {"title": "Gradient-filled heading text", "note": "the main heading is filled with a purple-pink gradient", "fix": "Use one solid text colour."}
    }
  }},
  "screens": [
    {"id": "desktop", "name": "桌面 1440", "image": "desktop.png", "approximate": false}
  ],
  "issues": [
    {"id": "R1", "finding_type": "Issue", "category": "UI规范 → 视觉与内容表达 → 数据、图表与单位", "title": "同一组数字格式不统一",
     "rule": "同语义数据采用一致显示格式，保留业务精度", "screen": "desktop",
     "boxes": [[518, 212, 142, 46], [518, 364, 202, 44]],
     "where": "“本月已付”与“收入”两张卡片的主数字",
     "impact": "一个是整数,一个带两位小数,并排比较更费劲。",
     "fix": "确认业务精度后统一显示格式，保留原值。"},
    {"id": "R2", "finding_type": "Issue", "category": "UI规范 → 视觉与内容表达 → 布局、分组与信息密度", "title": "有一行的下内边距比其他行大",
     "rule": "同一列表内间距应一致", "screen": "desktop",
     "boxes": [[296, 408, 960, 152]],
     "measures": [
       {"type": "gap", "box": [296, 408, 960, 24], "label": "12"},
       {"type": "gap", "box": [296, 520, 960, 40], "label": "20", "bad": true},
       {"type": "radius", "box": [296, 408, 960, 152], "corner": "tr", "r": 16, "label": "r 8", "bad": true}
     ],
     "where": "第二行成员", "impact": "列表看起来高低不齐",
     "fix": "内边距和圆角改成和其他行一样的 12。"}
  ],
  "ai_taste": [
    {"id": "AI1", "category": "视觉审美 → 视觉品质与审美 → AI味审查", "title": "渐变填充的标题文字", "screen": "desktop",
     "boxes": [[508, 88, 444, 50]], "note": "大标题用紫粉渐变填充", "fix": "改为单一文字色。"}
  ]
}
```

- `finding_type`、`title`、`rule`、`where`、`impact`、`fix` 与报告中的同一个问题完全一致,用同样的文字。`id` 只是把红框和列表对应起来的内部键,页面上不显示(显示的是问题/建议类型词语或"AI 味")。`rule` 用文字写依据,不写规则代号。
- `boxes`:每个框是 `[x, y, 宽, 高]`,单位是**截图像素**,原点在截图左上角。一条问题可以有多个框(例如 ② 级一致性问题,把对照的两处都框出来)。
- `screen` 不写时默认第一个画面。`image` 是相对 JSON 文件的路径。红框是看截图估计的画面,设 `"approximate": true`。


**报告字段对应**：`finding_type` 只接受 `Issue`、`Suggestion`，`status` 为证据状态；标注仅接收 `Confirmed`，待确认留在报告。`id` 为画面条目标识，同一发现跨画面用不同 `id`、同一 `finding_id`。无障碍发现设置 `accessibility_detail: true`，仅用于展示归组；每个独立发现使用自己的 `finding_id`。同根因且同修法合并后，同画面多位置放在一条内，跨画面复用发现标识。停用旧 `severity` 字段，旧数据先按新版类型与确认状态转换。 常规审查中，仅代码或标记层的无障碍发现只进折叠细项。已观察到的可见或操作障碍进主清单。完整审计按独立发现计数。 仅附录项不标注。三类 UI 问题使用 issues，不重复写入 ai_taste。

| 报告内容 | 标注JSON纯文本字段 |
|---|---|
| 证据类型、证据内容 | `evidence_type`、`evidence` |
| 设计决策、具体动作 | `design_decision`、`fix` |
| 具体示例、借用与适配 | `reference`、`adaptation` |
| 保留条件、未决依赖 | `preserve`、`dependencies` |
| 实施输出、完成标准 | `implementation`、`acceptance` |
| 实际实施和验证结果（仅做过后填写） | `implementation_result`、`verification_result` |

依据、影响与改法直接显示。位置、证据类型、证据和完成标准合并在「查看更多具体信息」下，默认隐藏，点击旁边的「展开」才显示，再点「收起」隐藏。只填有依据的纯文本，空字段省略。旧版 note 是观察描述，不能替代证据类型。完整修复清单随报告交付。

生成器校验大类、7组33子类对应关系、状态、唯一标识及有效坐标；跨域分类仍按 `finding-taxonomy.md`，不强制使用默认大类。无法生成时按报错修正数据，不删校验来绕过。

### 3.2 框的位置与截图绑定

优先在采集目标状态时给 `capture_flow.mjs` 的该状态加入 `findings`（只含已知定位请求的 `id`、`selectors`、`measureSelectors`），同时取得截图与几何旁文件。`screen.image` 和 `screen.evidence` 分别引用 manifest 中的图片和 `.evidence.json`；条目的定位请求须与采集时相同。旁文件保存图片SHA256、状态、视口、DPR、滚动位置与坐标；它是原截图的机器可读附件，不是新审查表。

```json
{"id":"filter-open","steps":[{"click":"#filter"}],
 "expect":[{"selector":"#filter-panel","state":"visible"}],
 "findings":[{"id":"R1","selectors":["#filter-panel"],
   "measureSelectors":[{"type":"padding","selector":"#filter-panel","sides":"tb"}]}]}
```

- **已有截图**：定位脚本只消费其匹配旁文件，不重新打开默认页面替换原图；请求变化或原图没有对应几何时，在原图上手工定位并标估计，或只补采同一状态。不得用另一状态的坐标抵扣。
- **新默认画面**：也在网页计划中提供 `findings`。定位脚本只读取图片和旁文件，不启动浏览器。
- **只有截图/手工框**：写 `boxes`，`approximate:true`；同一问题的多处位置合并在一个数组。超出画面的对象只标可见部分，不给负尺寸或越界框。
- **重复解析**：生成坐标替换旧生成值，不追加；校验不匹配返回非零并写 `locateErrors`。检查原因，修复定位或明确改为原图手工标注后再生成，不能仅清空错误绕过。

已有 DOM 画面能沿用定位结果时不重复取证；无法恢复对应状态就保留原图与局限，不重新构造页面。

### 3.3 尺寸标注

问题本身是**布局里的一个数值**时,给它加 `measures`:间距或内边距不均、外边距、元素之间的间距、没对齐、同类元素尺寸不一致、圆角不统一。标出能让问题一眼看出来的数值:有问题的那个(`"bad": true`),**以及**它应该对齐的那个。每条问题不超过 6 个标注。

| `type` | 字段 | 画出来是 |
|---|---|---|
| `gap`(或 `padding`) | `box` = 间距区域 `[x, y, 宽, 高]`;`dir` 为 `"x"` 或 `"y"`(可选,默认量较短的一边) | 斜线填充区域,1px 两端带短横的测量线,数值标签 |
| `size` | `box` = 元素 | 1px 虚线轮廓,下方实心"宽 × 高"标签 |
| `radius` | `box` = 元素,`corner` 为 `tl`/`tr`/`br`/`bl`,`r` = 截图像素下的半径 | 该角的弧线,外侧"r N"标签 |
| `line` | `from` `[x, y]`,`to` `[x, y]` | 1px 虚线辅助线(用于对齐边缘),可带标签 |

每个标注都有 `label`,可加 `"bad": true`。坐标和 `boxes` 一样用截图像素。

**数值从哪里来——绝不编造:**
- **从同次 DOM 取证**：按3.2在目标状态采集 `measureSelectors`。坐标与弧线半径用截图像素，标签数值为 CSS px；圆角支持百分比及椭圆半径。边距标为计算样式值，不当作元素实际分隔距离；真实间隔用 `gap`。变换/缩放导致无法可靠换算、局部画面越界或截图期间几何变化时保留警告，不输出伪精确标注。
  - `{"type": "padding", "selector": ".card", "sides": "tb"}` — 内边距区域(`t` 上、`r` 右、`b` 下、`l` 左);
  - `{"type": "margin", "selector": ".title", "sides": "b"}` — 外边距区域;
  - `{"type": "gap", "selectors": [".a", ".b"]}` — 两个元素之间的间距;
  - `{"type": "size", "selector": ".btn"}` 和 `{"type": "radius", "selector": ".card", "corner": "tr"}`。

  `"index": n` 取第 n 个匹配,`"bad": true` 标出有问题的数值。只把出问题的那一边标红:正确的一边写一条,出问题的一边另写一条并加 `bad`。
- **只有截图:** 按画面几何检查的结果手动画标注,每个标签都带"≈"("≈24"、"≈97 × 32"),单位是截图像素;只有截图比例已知时才写 CSS px。证据为截图观察,与报告一致。读不准的数值只画斜线区域或辅助线,不写数字。

标签上的数字必须和报告里的一致。

### 3.4 运行

```bash
# 使用 selectors 或 measureSelectors 时先运行（Node）
node <skill 目录>/scripts/locate_boxes.mjs findings.json out/findings.resolved.json
# 生成单文件网页(只需要 Python 3 标准库)
python3 <skill 目录>/scripts/build_redline.py out/findings.resolved.json out/designlens-redline.html
```

- 只有截图、手写 `boxes` 时,跳过第一条命令,直接对 findings.json 运行第二条。
- 所有中间文件和输出都写进单独的输出文件夹,**不要写进用户的项目目录**。
- 截图以 data URI 内嵌,输出文件可以离线打开、直接发给别人。

### 3.5 检查

生成后打开页面看一次(能截图就截一张):每个红框和尺寸标注是否落在对应元素上,标签有没有挡住关键内容。位置不对先核对图像与状态绑定；手工框修正 `boxes`，选择器变化则补采同态几何后重新生成,最多调整两次;仍对不准的条目去掉框,只保留在列表里,并在报告中注明。 切换语言，确认画面名、条目与展开内容都有译文。

## 4. 交付

- 交付可离线打开的 HTML，说明点标题或红框定位，用「展开」看详情，顶部切换语言。
- 报告是主体,标注页是辅助:标注页里的每条内容都必须能在报告中找到,不能出现报告里没有的新问题。

---

部分内容改编自 unslop(Damir Sokolovsky,CC BY 4.0,https://github.com/heydamir/unslop),改动说明见 `standards.md`。

本文件的依据来源和完整引用说明见 `standards.md` 的"各文件来源"一节;审查时不需要读。

分类字段 `category` 与报告的完整主题路径一致，`rule` 写依据文字。可定位纯审美建议放入现有 `issues`，使用 `finding_type: "Suggestion"`、同一发现内部 `id`、原图 `screen` 与 `boxes`；其 `impact` 描述表达与目标的差距，不虚构可用性伤害。运行脚本已支持建议筛选与虚线，无需新增数组。AI味仅放 `ai_taste`，与UI/审美同根因的发现只保留一个标注项，动作数不增加发现数。整体方向不强行画框；可定位但框不可靠时保留列表说明并注明局限。

数量按当前画面和筛选下的发现条目计，不按红框或修复动作计；同一条有多个框仍计一次。四类均保留，空类显示0条，表示当前展示无条目，不代表已审查无缺陷。`category`须为完整“大类 → 主题组 → 子类”；缺失或未知大类时生成器提示补齐，不按问题/建议类型或AI标签猜分类。七主题组与33子类沿用 `finding-taxonomy.md` 的主路径，不强制把每个主题组固定到单一大类。
