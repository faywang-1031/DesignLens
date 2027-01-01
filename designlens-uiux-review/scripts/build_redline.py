#!/usr/bin/env python3
"""DesignLens redline page builder.

Turns screenshots + a findings JSON into ONE self-contained HTML page where red
redline boxes animate onto the screenshot one finding at a time, with a list of
findings beside it. It only marks problems; it never shows before/after fixes.

Usage:
    python3 build_redline.py findings.json designlens-redline.html

Standard library only. Images (PNG, JPEG, GIF, WebP) are embedded as data URIs,
so the output opens offline by double-click. Paths in the JSON are relative to
the JSON file. See references/redline-page.md for the JSON format.

Optional measurement overlays (per finding, "measures") show the spacing,
padding, gaps, sizes, radii and alignment guides involved in a finding, drawn
the way design-inspection tools do: 1px lines, hatched spacing areas with
end-ticked measure lines, value pills, size pills and corner-radius arcs.

Redline styling (red boxes with corner marks and tags, staggered entrance) is
adapted from the Story video in unslop by Damir Sokolovsky (@heydamir),
https://github.com/heydamir/unslop, CC BY 4.0. Changes: no CSS morphing, no
before/after, no video; static screenshots with annotation boxes instead.
"""
import base64
import html
import json
import os
import struct
import sys
import math
import re
import hashlib
from pathlib import Path

FINDING_TYPES = ("Issue", "Suggestion")

TEXT = {
    "zh": {
        "lang": "zh-CN", "more": "查看更多具体信息", "fallback": "部分内容保留原文", "language": "切换到英文", "play": "播放标注", "pause": "暂停", "replay": "重播", "all": "全部显示",
        "filter": "筛选", "ai": "AI 味", "findings": "全部发现", "where": "位置", "impact": "用户会遇到什么",
        "fix": "修改建议", "rule": "依据",
        "types": {"Issue": "问题", "Suggestion": "建议"}, "note": "表现", "hint": "点击标题或红框联动定位",
        "disclaimer": "红框是标注，用来指出问题位置；不是测量结果。截图本身是原始画面，未做任何修改。",
        "count": "当前画面 · 共 {n} 条", "none": "当前画面与筛选下无标注", "groupCount": "{n} 条", "groupEmpty": "当前画面与筛选下无条目", "collapse": "收起", "expand": "展开",
        "approx": "此画面只有截图,红框位置是看图估计的,可能有偏差;以报告中的文字描述为准。",
        "mlegend": "蓝色是相关尺寸,红色是有问题的数值;带 ≈ 的是从截图读出的约数",
    },
    "en": {
        "lang": "en", "more": "More details", "fallback": "Some text is shown in the original language.", "language": "Switch to Chinese", "play": "Play", "pause": "Pause", "replay": "Replay", "all": "Show all",
        "filter": "Filter", "ai": "AI taste", "findings": "Findings", "where": "Where", "impact": "What users experience",
        "fix": "Fix", "rule": "Basis",
        "types": {"Issue": "Issue", "Suggestion": "Suggestion"}, "note": "What", "hint": "Select a title or box to locate a finding",
        "disclaimer": "Red boxes are annotations that point at problems; they are not measurements. Screenshots are the original screens, unmodified.",
        "count": "Current screen · {n} findings", "none": "No annotations for this screen and filter", "groupCount": "{n} findings", "groupEmpty": "No items for this screen and filter", "collapse": "Collapse", "expand": "Expand",
        "approx": "Screenshot only: box positions were estimated by eye and may be off; the report's written description is authoritative.",
        "mlegend": "Blue shows the related measurements, red the value at fault; values with ≈ were read off the screenshot",
    },
}


DOMAIN_NAMES = {
    "zh": ["UI规范", "UX流程", "视觉审美", "产品功能"],
    "en": ["UI standards", "UX flows", "Visual aesthetics", "Product functionality"],
}
DOMAIN_ALIASES = {
    "ui规范": 0, "uistandards": 0,
    "ux流程": 1, "uxflows": 1,
    "视觉审美": 2, "visualaesthetics": 2,
    "产品功能": 3, "productfunctionality": 3, "productfunction": 3,
}

DETAIL_FIELDS = ["rule", "where", "impact", "evidence_type", "evidence", "note", "design_decision", "fix", "reference", "adaptation", "preserve", "dependencies", "implementation", "acceptance", "implementation_result", "verification_result"]
for language, labels in {
    "zh": ["依据", "位置", "用户会遇到什么", "证据类型", "证据", "表现", "设计决策", "具体修改", "具体参考", "借用与适配", "保留约束", "依赖与待确认", "实施输出", "完成标准", "实施结果", "验证结果"],
    "en": ["Basis", "Location", "Impact", "Evidence type", "Evidence", "Observation", "Design decision", "Suggested change", "Specific reference", "How to adapt it", "Preserve", "Dependencies / unknowns", "Implementation output", "Acceptance criteria", "Implementation result", "Verification result"],
}.items():
    TEXT[language].update(dict(zip(DETAIL_FIELDS, labels)))


# Display translations from the bilingual taxonomy. Classification still uses taxonomy_pairs.
TOPIC_LABELS = {
    "视觉与内容表达": "Visual and content expression",
    "视觉层级与注意力": "Visual hierarchy and attention",
    "布局、分组与信息密度": "Layout, grouping and density",
    "字体、颜色与可读性": "Typography, colour and readability",
    "文案与术语": "Copy and terminology",
    "数据、图表与单位": "Data, charts and units",
    "交互与操作效率": "Interaction and efficiency",
    "可发现性与可操作性": "Discoverability and operability",
    "一致性与惯例": "Consistency and conventions",
    "表单与输入体验": "Forms and input",
    "用户控制与使用环境": "User control and usage environment",
    "多设备与输入方式适配": "Device and input adaptation",
    "本地化与使用情境": "Localization and context",
    "用户目标与信息组织": "User goals and information organization",
    "心智模型与概念理解": "Mental models and concepts",
    "信息架构与分类": "Information architecture and classification",
    "导航与位置感": "Navigation and orientation",
    "搜索、筛选与排序": "Search, filtering and sorting",
    "流程长度与操作效率": "Flow length and efficiency",
    "认知负担与选择负担": "Cognitive and choice load",
    "状态、反馈与错误处理": "States, feedback and error handling",
    "系统状态与进度": "System status and progress",
    "操作反馈与结果确认": "Action feedback and confirmation",
    "状态与边界场景完整性": "States and edge cases",
    "错误预防与误操作防护": "Error prevention",
    "错误说明与恢复": "Error explanation and recovery",
    "取消、撤销与退出": "Cancel, undo and exit",
    "中断与任务连续性": "Interruptions and task continuity",
    "性能与等待体验": "Performance and waiting",
    "信任、服务与长期体验": "Trust, service and long-term experience",
    "规则、费用与结果透明度": "Rules, fees and outcome transparency",
    "隐私、权限与安全体验": "Privacy, permissions and security experience",
    "自主选择与诱导设计": "Autonomy and manipulative design",
    "新手引导与帮助": "Onboarding and help",
    "服务衔接与情绪体验": "Service continuity and emotional experience",
    "视觉品质与审美": "Visual quality and aesthetics",
    "资产审查": "Asset review",
    "AI味审查": "AI-taste review",
    "视觉创意与整体品质": "Visual creativity and overall quality",
    "用户目标与功能匹配": "User goals and capability fit"
}


def taxonomy_pairs():
    # Only the maintained taxonomy defines valid group/subtype pairs.
    text = (Path(__file__).resolve().parent.parent / "references/finding-taxonomy.md").read_text(encoding="utf-8-sig")
    rows = re.findall(r"^\|\s*([^|]+?)\s*\|\s*(\d+)\.\s*([^|]+?)\s*\|", text, re.M)
    if {int(r[1]) for r in rows} != set(range(1, 34)):
        raise ValueError("Taxonomy must contain exactly the 33 numbered subtypes")
    def aliases(value):
        value = value.strip()
        m = re.fullmatch(r"(.+?)\s*\(([^()]+)\)", value)
        return {value, m[1].strip(), m[2].strip()} if m else {value}
    return {(g, s) for group, _, subtype in rows for g in aliases(group) for s in aliases(subtype)}

def topic_path(item):
    parts = [p.strip() for p in str(item.get("category", "")).split("→")]
    domain = DOMAIN_ALIASES.get("".join(parts[0].lower().split()))
    if len(parts) != 3 or not all(parts) or domain is None:
        raise ValueError(f"{item.get('id', item.get('title', 'Finding'))}: category must be a full known domain → topic group → subtype path; complete it before generating annotations.")
    if (parts[1], parts[2]) not in taxonomy_pairs():
        raise ValueError(f"{item.get('id')}: unknown or mismatched topic group/subtype: {parts[1:]}")
    return {"domain": domain, "topic": parts[1], "subtype": parts[2]}


def finite(value):
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)


def valid_box(box, width, height, label):
    if not isinstance(box, list) or len(box) != 4 or not all(finite(x) for x in box):
        raise ValueError(f"{label}: box must contain four finite numbers")
    x, y, w, h = box
    if x < 0 or y < 0 or w <= 0 or h <= 0 or x+w > width+.1 or y+h > height+.1:
        raise ValueError(f"{label}: box outside image or nonpositive size")


def valid_measures(measures, width, height, label):
    for m in measures:
        if m.get("type") == "line":
            for key in ("from", "to"):
                point = m.get(key)
                if not isinstance(point, list) or len(point)!=2 or not all(finite(v) for v in point) or not (0<=point[0]<=width and 0<=point[1]<=height):
                    raise ValueError(f"{label}: invalid line endpoint")
        elif m.get("type") in ("gap", "padding", "size", "radius"):
            valid_box(m.get("box"), width, height, label)
            if m["type"] == "radius":
                rx, ry = m.get("rx", m.get("r")), m.get("ry", m.get("r"))
                if m.get("corner", "tr") not in ("tl", "tr", "br", "bl") or not all(finite(v) and v>=0 for v in (rx,ry)) or rx>m["box"][2] or ry>m["box"][3]:
                    raise ValueError(f"{label}: invalid radius")
        else:
            raise ValueError(f"{label}: unknown measurement type")


def image_size(data):
    """Return (width, height) for PNG, GIF, JPEG, or WebP bytes, or None."""
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", data[16:24])
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return struct.unpack("<HH", data[6:10])
    if data[:2] == b"\xff\xd8":
        i = 2
        while i < len(data) - 9:
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                h, w = struct.unpack(">HH", data[i + 5:i + 9])
                return w, h
            length = struct.unpack(">H", data[i + 2:i + 4])[0]
            i += 2 + length
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        chunk = data[12:16]
        if chunk == b"VP8X":
            w = 1 + int.from_bytes(data[24:27], "little")
            h = 1 + int.from_bytes(data[27:30], "little")
            return w, h
        if chunk == b"VP8 ":
            w, h = struct.unpack("<HH", data[26:30])
            return w & 0x3FFF, h & 0x3FFF
        if chunk == b"VP8L":
            b = data[21:25]
            w = 1 + (((b[1] & 0x3F) << 8) | b[0])
            h = 1 + (((b[3] & 0x0F) << 10) | (b[2] << 2) | ((b[1] & 0xC0) >> 6))
            return w, h
    return None


MIME = {b"\x89PNG": "image/png", b"GIF8": "image/gif", b"\xff\xd8\xff": "image/jpeg", b"RIFF": "image/webp"}


def mime_of(data):
    for sig, m in MIME.items():
        if data.startswith(sig):
            return m
    return "application/octet-stream"


def load(spec_path):
    with open(spec_path, encoding="utf-8") as f:
        spec = json.load(f)
    base = os.path.dirname(os.path.abspath(spec_path))
    screens = []
    screen_meta = {}
    for s in spec.get("screens", []):
        if not isinstance(s.get("id"), str) or not s["id"] or s["id"] in screen_meta:
            raise ValueError("Screens need nonempty unique ids")
        if s.get("locateErrors"):
            raise ValueError(f"{s['id']}: unresolved locateErrors; resolve or explicitly switch to reviewed manual annotation")
        path = os.path.join(base, s["image"])
        with open(path, "rb") as f:
            data = f.read()
        digest = hashlib.sha256(data).hexdigest()
        if s.get("imageSha256", digest) != digest:
            raise ValueError(f"{s['id']}: screenshot hash changed")
        if s.get("evidence"):
            with open(os.path.join(base, s["evidence"]), encoding="utf-8") as f:
                captured = json.load(f)
            if captured.get("imageSha256") != digest or captured.get("stateStatus") not in ("observed", "verified"):
                raise ValueError(f"{s['id']}: mismatched or unverified capture evidence")
        if s.get("captureMetadata", {}).get("stateStatus", "observed") not in ("observed", "verified"):
            raise ValueError(f"{s['id']}: diagnostic state cannot be annotated as confirmed")
        size = image_size(data) or (s.get("width"), s.get("height"))
        if not size[0] or not size[1]:
            sys.exit(f"Can't read the size of {s['image']}; add width and height to that screen.")
        screen_meta[s["id"]] = (size[0], size[1], digest)
        screens.append({
            "id": s["id"], "name": s.get("name", s["id"]),
            "w": size[0], "h": size[1], "approx": bool(s.get("approximate", False)),
            "src": f"data:{mime_of(data)};base64," + base64.b64encode(data).decode("ascii"),
        })
    if not screens:
        sys.exit("The JSON needs at least one screen.")
    ids = {s["id"] for s in screens}
    marks = []
    mark_ids, occurrences, identities = set(), set(), {}
    for kind, key in (("issue", "issues"), ("ai", "ai_taste")):
        for item in spec.get(key, []):
            identity = item.get("id")
            if not isinstance(identity, str) or not identity or identity in mark_ids:
                raise ValueError("Finding occurrence ids must be nonempty and unique across issues/ai_taste")
            mark_ids.add(identity)
            if not isinstance(item.get("title"), str) or not item["title"].strip():
                raise ValueError(f"{identity}: title is required")
            if "severity" in item:
                raise ValueError(f"{identity}: legacy severity is unsupported; use finding_type Issue/Suggestion and evidence status")
            finding_type = item.get("finding_type", "Suggestion" if kind == "ai" else None)
            if finding_type not in FINDING_TYPES or (kind == "ai" and finding_type != "Suggestion"):
                raise ValueError(f"{identity}: invalid finding_type; AI-taste observations are Suggestions")
            status = item.get("status", "Confirmed")
            if status not in ("Confirmed", "已确认"):
                raise ValueError(f"{identity}: unconfirmed findings stay in the report, not the redline marks")
            status = "Confirmed"
            if item.get("detail_only") or (item.get("code_only_accessibility") and spec.get("review_mode", "standard") != "full"):
                raise ValueError("Appendix-only accessibility findings cannot be marked")
            if "accessibility_detail" in item and not isinstance(item["accessibility_detail"], bool):
                raise ValueError(f"{identity}: accessibility_detail must be boolean")
            for field in DETAIL_FIELDS:
                if field in item and not isinstance(item[field], str):
                    raise ValueError(f"{identity}: {field} must be plain text")
            item = {**item, "finding_type": finding_type, "status": status}
            scr = item.get("screen", screens[0]["id"])
            if scr not in ids:
                sys.exit(f"{item.get('id')} points at unknown screen '{scr}'.")
            finding_id = item.get("finding_id", identity)
            if not isinstance(finding_id, str) or not finding_id or (finding_id, scr) in occurrences:
                raise ValueError(f"{identity}: duplicate finding on the same screen; merge locations")
            occurrences.add((finding_id, scr))
            semantics = (item["category"], item["title"], finding_type, status, item.get("accessibility_detail", False))
            if finding_id in identities and identities[finding_id] != semantics:
                raise ValueError(f"{identity}: same finding_id has inconsistent classification/title/status")
            identities[finding_id] = semantics
            w, h, digest = screen_meta[scr]
            if item.get("geometryImageSha256", digest) != digest:
                raise ValueError(f"{identity}: coordinates belong to another screenshot")
            boxes = item.get("boxes") or []
            for box in boxes:
                valid_box(box, w, h, identity)
            valid_measures(item.get("measures") or [], w, h, identity)
            if not boxes:
                print(f"note: {item.get('id')} has no boxes; it is listed but not drawn.", file=sys.stderr)
            marks.append({**item, **topic_path(item), "kind": kind, "screen": scr, "boxes": boxes, "measures": item.get("measures") or []})
    # Stable domain grouping preserves source/page/task order; no type or impact ranking.
    marks.sort(key=lambda m: m["domain"])
    return spec, screens, marks


CSS = r"""
:root{color-scheme:light;--suggest:#535960;--suggestbg:#efefef;--topic:#125ebf;--topicbg:#e3f1ff;--ms:#1e8fff;--bg:#fff;--panel:#fff;--fg:#15191f;--mut:#5d626a;--line:#e2e6eb;--stage:#fff;--red:#e5383b;--redbg:rgba(229,56,59,.08)}
*{box-sizing:border-box}html,body{margin:0}body{background:var(--bg);color:var(--fg);font:14px/1.6 -apple-system,"PingFang SC","Microsoft YaHei","Segoe UI",system-ui,sans-serif}
header{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:14px 20px;border-bottom:1px solid var(--line);background:var(--panel);position:sticky;top:0;z-index:30}
header h1{font-size:16px;margin:0;font-weight:600}header .sub{color:var(--mut);font-size:13px}
.ctrl{margin-left:auto;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
button,select{font:inherit;font-size:13px;color:var(--fg);background:transparent;border:1px solid var(--line);border-radius:6px;padding:5px 10px;cursor:pointer}
button.pri{background:#c62c33;border-color:#c62c33;color:#fff}button:focus-visible,select:focus-visible{outline:2px solid var(--red);outline-offset:2px}
.tabs{display:flex;gap:4px;padding:10px 20px 0;flex-wrap:wrap}.tabs button.on{border-color:var(--fg);font-weight:600}
.wrap{display:grid;grid-template-columns:minmax(0,1fr) clamp(354px,31vw,480px);gap:16px;padding:12px 20px 40px;align-items:start}
.stage{background:var(--stage);border:1px solid var(--line);border-radius:8px;padding:16px;overflow:auto;max-height:calc(100vh - 150px)}
.shot{position:relative;container-type:inline-size;margin:0 auto;max-width:100%}.shot img{display:block;width:100%;height:auto;border-radius:2px;box-shadow:0 1px 3px rgba(0,0,0,.18)}
.layer{position:absolute;inset:0}
.meas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:7}
.pills{position:absolute;inset:0;pointer-events:none;z-index:8}
.ms,.mp{display:none}.ms.on,.mp.on{display:block}
.ms *{vector-effect:non-scaling-stroke}
.pl{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font:600 11px/17px ui-monospace,"SF Mono",Menlo,monospace;padding:0 5px;border-radius:3px;background:#0d1520;color:var(--ms);box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.pl.sz{background:var(--ms);color:#fff}.pl.bad{color:#fff;background:var(--red)}.pl.bad.sz{background:var(--red)}
.mlegend{display:none;margin:8px 0 0;color:var(--mut);font-size:12px}.mlegend.on{display:block}
.mk{position:absolute;border:1px solid var(--red);background:var(--redbg);opacity:0;transform:scale(1.04);transition:opacity .25s ease,transform .3s ease,box-shadow .3s ease;cursor:pointer;border-radius:2px}
.mk.on{opacity:1;transform:scale(1)}
.mk.sev-Issue,.mk.sev-Suggestion,.mk.ai{background:transparent}.mk.sev-Suggestion,.mk.ai{border-style:dashed}
.mk.focus{box-shadow:0 0 0 2px rgba(229,56,59,.18);z-index:5}
.mk i{position:absolute;width:5px;height:5px;background:#fff;border:1px solid var(--red)}
.mk i:nth-child(1){left:-3px;top:-3px}.mk i:nth-child(2){right:-3px;top:-3px}.mk i:nth-child(3){left:-3px;bottom:-3px}.mk i:nth-child(4){right:-3px;bottom:-3px}
.tag{position:absolute;left:-1px;bottom:calc(100% + 4px);white-space:nowrap;background:var(--red);color:#fff;font-family:inherit;font-weight:600;font-size:11px;line-height:18px;padding:0 6px;border-radius:999px;max-width:min(360px,100cqw);transform:translateX(min(0px,calc(var(--room) - 100%)));overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.tag .tf{display:none}.mk.focus .tag{font-size:12.5px;line-height:24px;padding:0 10px;z-index:6}.mk.focus .tag .tf{display:inline}.mk.focus .tag .ti{display:none}
.layer.dim .mk.on:not(.focus){opacity:.38}
.layer.measuring .mk.on:not(.focus){opacity:.1}.layer.measuring .mk.focus{background:transparent}.layer.measuring .mk.focus .tag{font-size:11px;line-height:18px;padding:0 6px}.layer.measuring .mk.focus .tag .tf{display:none}.layer.measuring .mk.focus .tag .ti{display:inline}
.mk.low .tag{bottom:auto;top:calc(100% + 6px)}
.mk.sev-Suggestion:not(.ai) .tag{background:var(--suggestbg);color:var(--suggest)}
.mk.ai .tag{background:var(--fg);color:var(--panel)}
aside{min-width:0;scroll-padding:8px;background:var(--panel);border:1px solid var(--line);border-radius:8px;max-height:calc(100vh - 150px);overflow:auto;position:sticky;top:72px}
aside .hd{padding:12px 14px;border-bottom:1px solid var(--line);color:var(--mut);font-size:12.5px}
.item{scroll-margin-top:80px;padding:20px;border-bottom:1px solid var(--line);overflow-wrap:anywhere;background:#fff}
.item.focus{box-shadow:inset 3px 0 var(--red)}
.item .t{display:block;text-align:left;font-size:18px;font-weight:700;line-height:1.45;padding:0;border:0;border-radius:2px;overflow-wrap:anywhere}
.item .t:hover{text-decoration:underline;text-underline-offset:4px}
.domain-group+.domain-group{border-top:1px solid var(--line)}
.domain-heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:16px 14px 10px;background:var(--panel)}
.domain-heading h2{flex:1;min-width:0;font-size:15px;line-height:1.4;margin:0;font-weight:700}
.domain-toggle{display:inline-flex;align-items:center;gap:4px;flex:none;padding:3px 5px;font-size:12px;color:var(--mut);border:0;background:transparent}.domain-toggle:hover{color:var(--fg);background:var(--stage)}.domain-toggle svg{width:12px;height:12px;transition:transform .15s}.domain-toggle[aria-expanded="false"] svg{transform:rotate(180deg)}.domain-content[hidden]{display:none}
.domain-count{font-size:12px;color:var(--mut);font-weight:400;white-space:nowrap;font-variant-numeric:tabular-nums}
.topic-subtype{font-size:15px;color:var(--mut);line-height:1.55;margin-top:6px}
.topic-row{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;margin:14px 0 0}
.topic-group,.badge{font-size:13px;line-height:1.45;padding:2px 9px;border-radius:6px;border:1px solid transparent}
.topic-group{color:var(--topic);border-color:#4383d1;background:var(--topicbg)}
.badge.Issue{color:#bb2632;border-color:#e2777d}.badge.Suggestion{background:var(--suggestbg);color:var(--suggest)}.badge.ai{background:var(--fg);color:var(--panel)}
.domain-group .item:last-child{border-bottom:0}.domain-empty{padding:0 14px 14px;font-size:12px;color:var(--mut)}
.item dl{margin:0}.item dt{margin:17px 0 4px;color:var(--mut);font-size:14px}
.item dd{margin:0;white-space:pre-wrap;line-height:1.7;font-size:14px}
.more-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:18px;padding-top:12px;border-top:1px solid var(--line);color:var(--mut);font-size:13px}
.more-toggle{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;min-height:30px;color:var(--topic);border-color:#c8d7ea}
.more-toggle::after{content:"";width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg)}
.more-toggle[aria-expanded=true]::after{transform:translateY(2px) rotate(225deg)}
.more-toggle:hover,#locale:hover{background:var(--topicbg)}#locale{margin-left:4px;color:var(--topic)}
#fallback{font-size:12px;color:var(--mut);padding:8px 20px 0}
.ctrl,.ctrl label,header>div,.tabs button{max-width:100%;overflow-wrap:anywhere}
@media(max-width:640px){header{position:static;padding:12px}.ctrl{margin:0}.wrap{padding:12px}.tabs{padding:10px 12px 4px;overflow-x:auto;flex-wrap:nowrap}.tabs button{flex:none}.ctrl{gap:4px}.ctrl button,.ctrl select{padding:5px 7px}#locale{margin:0}.item{scroll-margin-top:8px;padding:16px}.item .t{font-size:17px}.stage{padding:6px}}
.empty{padding:16px;color:var(--mut)}
.approx{display:none;margin:0 0 10px;padding:8px 12px;border:1px dashed var(--red);border-radius:6px;color:var(--fg);font-size:13px}.approx.on{display:block}
footer{padding:0 20px 24px;color:var(--mut);font-size:12px}
@media (max-width:900px){.wrap{grid-template-columns:minmax(0,1fr)}aside{position:static;max-height:none}.stage{max-height:none}}
@media (prefers-reduced-motion:reduce){.mk{transition:none}}
"""

JS = r"""
const D=window.__DATA__, sourceMarks=D.marks, sourceScreens=D.screens;
let cur=D.screens[0].id,timer=null,idx=-1,filt='all',lang=D.lang,T;
const collapsedDomains=new Set(),expanded=new Set();
const $=s=>document.querySelector(s);
const privateFields=['where','evidence_type','evidence','acceptance'];
function localize(next){
  lang=next;T=D.texts[lang];D.domains=D.domainNames[lang];
  const tr=D.translations[lang]||{}, switching=lang!==D.lang;
  let missing=false;
  const value=(raw,translated)=>{
    if(!switching||!raw)return raw;
    if(typeof translated==='string'&&translated.trim())return translated;
    missing=true;return raw;
  };
  const term=v=>D.terms[v]?.[lang]||v;
  D.screens=sourceScreens.map(s=>({...s,name:value(s.name,tr.screens?.[s.id])}));
  D.marks=sourceMarks.map(m=>{
    const item={...m,topic:term(m.topic),subtype:term(m.subtype)};
    const translated=tr.marks?.[m.id];
    for(const k of ['title',...D.detailFields])item[k]=value(m[k],translated?.[k]);
    return item;
  });
  document.documentElement.lang=T.lang;
  document.title=$('h1').textContent=value(D.title,tr.title)||'DesignLens';
  $('#subtitle').textContent=value(D.subtitle,tr.subtitle)||'';
  $('#play').textContent=timer?T.pause:T.play;
  for(const k of ['replay','all','filter','hint','disclaimer'])$('#'+k).textContent=T[k];
  for(const op of $('#filt').options)op.textContent=op.value==='all'?T.findings:op.value==='ai'?T.ai:T.types[op.value];
  $('#locale').textContent=lang==='zh'?'English':'中文';
  $('#locale').setAttribute('aria-label',T.language);
  $('#fallback').hidden=!missing;$('#fallback').textContent=missing?T.fallback:'';
  $('#tabs').replaceChildren();tabs();
}
function findingBody(e,m,mi){
  const fields=keys=>keys.filter(k=>m[k]).map(k=>'<dt>'+esc(T[k])+'</dt><dd>'+esc(m[k])+'</dd>').join('');
  const badge=m.kind==='ai'?'ai':m.finding_type;
  const main=fields(D.detailFields.filter(k=>!privateFields.includes(k)));
  const more=fields(privateFields);
  e.innerHTML='<button type="button" class="t">'+esc(m.title)+'</button>'+
    '<div class="topic-subtype">'+(lang==='zh'?'（'+esc(m.subtype)+'）':'('+esc(m.subtype)+')')+'</div>'+
    '<div class="topic-row"><span class="badge '+badge+'">'+esc(sevName(m))+'</span><span class="topic-group">'+esc(m.topic)+'</span></div>'+
    (main?'<dl>'+main+'</dl>':'');
  e.onclick=ev=>{if(ev.target.closest('.more-row,.det')||window.getSelection()?.toString())return;stop();focus(mi,true)};
  if(!more)return;
  e.insertAdjacentHTML('beforeend','<div class="more-row"><span>'+esc(T.more)+'</span><button type="button" class="more-toggle" aria-controls="extra-'+mi+'"></button></div><dl hidden class="det" id="extra-'+mi+'">'+more+'</dl>');
  const btn=e.querySelector('.more-toggle'),details=e.querySelector('.det');
  function update(){
    const open=expanded.has(mi);
    details.hidden=!open;btn.setAttribute('aria-expanded',String(open));
    btn.textContent=open?T.collapse:T.expand;
    btn.setAttribute('aria-label',btn.textContent+' · '+T.more+' · '+m.title);
  }
  btn.onclick=()=>{stop();expanded.has(mi)?expanded.delete(mi):expanded.add(mi);update();
    if(!details.hidden){
      const row=btn.closest('.more-row'),room=Math.min(innerHeight,$('aside').clientHeight);
      if(details.offsetHeight+row.offsetHeight+32<room)details.scrollIntoView({block:'nearest'});
      else row.scrollIntoView({block:'start'});
    }};
  update();
}
const countLabel=(pattern,n)=>(n===1?pattern.replace('findings','finding'):pattern).replace('{n}',n);
const visible=m=>m.screen===cur&&(filt==='all'||(filt==='ai'?m.kind==='ai':m.finding_type===filt));
const sevName=m=>m.kind==='ai'?T.ai:(T.types[m.finding_type]||m.finding_type);
function label(m){return sevName(m)+' · '+m.title}
function setDomainCollapsed(domain,closed){
  closed?collapsedDomains.add(domain):collapsedDomains.delete(domain);
  const group=document.querySelector('.domain-group[data-domain="'+domain+'"]');if(!group)return;
  const button=group.querySelector('.domain-toggle'),content=group.querySelector('.domain-content');
  content.hidden=closed;button.setAttribute('aria-expanded',String(!closed));
  button.querySelector('.toggle-label').textContent=closed?T.expand:T.collapse;
  button.setAttribute('aria-label',(closed?T.expand:T.collapse)+' '+D.domains[domain]);
}
function render(){
  const s=D.screens.find(x=>x.id===cur);
  $('#shot').style.width=Math.min(s.w,1600)+'px';$('#approx').classList.toggle('on',!!s.approx);$('#approx').textContent=T.approx;$('#img').src=s.src;$('#img').alt=s.name;
  const L=$('#layer');L.innerHTML='';
  D.marks.forEach((m,mi)=>{if(m.screen!==cur)return;m.boxes.forEach((b,bi)=>{
    const e=document.createElement('div');e.className='mk sev-'+(m.finding_type||'')+(m.kind==='ai'?' ai':'')+(b[1]/s.h<0.06?' low':'');
    e.style.cssText=`--room:${100-b[0]/s.w*100}cqw;left:${b[0]/s.w*100}%;top:${b[1]/s.h*100}%;width:${b[2]/s.w*100}%;height:${b[3]/s.h*100}%`;
    e.dataset.m=mi;e.innerHTML='<i></i><i></i><i></i><i></i><span class="tag"><span class="ti"></span><span class="tf"></span></span>';
    e.querySelector('.ti').textContent=sevName(m);e.querySelector('.tf').textContent=bi===0?label(m):sevName(m);
    e.onclick=()=>{stop();focus(mi,true,true)};L.appendChild(e)})});
  const A=$('#list');A.innerHTML='';const vs=D.marks.map((m,i)=>[m,i]).filter(([m])=>visible(m));
  $('#count').textContent=vs.length?countLabel(T.count,vs.length):T.none;
  D.domains.forEach((name,domain)=>{
    const rows=vs.filter(([m])=>m.domain===domain);
    const group=document.createElement('section');group.className='domain-group';group.dataset.domain=domain;
    const head=document.createElement('div');head.className='domain-heading';
    const h=document.createElement('h2');h.textContent=name;head.appendChild(h);
    const count=document.createElement('span');count.className='domain-count';count.textContent=countLabel(T.groupCount,rows.length);head.appendChild(count);
    const toggle=document.createElement('button');toggle.type='button';toggle.className='domain-toggle';
    toggle.setAttribute('aria-controls','domain-content-'+domain);
    toggle.innerHTML='<span class="toggle-label"></span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 7.5 6 4l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
    toggle.onclick=()=>{stop();setDomainCollapsed(domain,!collapsedDomains.has(domain))};head.appendChild(toggle);group.appendChild(head);
    const content=document.createElement('div');content.className='domain-content';content.id='domain-content-'+domain;group.appendChild(content);
    rows.forEach(([m,mi])=>{const e=document.createElement('div');e.className='item';e.dataset.m=mi;
      findingBody(e,m,mi);content.appendChild(e)});
    if(!rows.length){const empty=document.createElement('div');empty.className='domain-empty';empty.textContent=T.groupEmpty;content.appendChild(empty)}
    A.appendChild(group);setDomainCollapsed(domain,collapsedDomains.has(domain));
  });
  applyFilter();drawMeasures();
}
const NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs){const v=String(attrs[k]);if(v.includes('var('))e.style.setProperty(k,v);else e.setAttribute(k,v)}parent&&parent.appendChild(e);return e}
function drawMeasures(){
  const s=D.screens.find(x=>x.id===cur),svg=$('#meas'),P=$('#pills');svg.innerHTML='';P.innerHTML='';
  svg.setAttribute('viewBox',`0 0 ${s.w} ${s.h}`);
  const k=s.w/Math.max(1,$('#shot').clientWidth||s.w);  // screenshot px per screen px
  const defs=el('defs',{},svg);
  [['hb','var(--ms)'],['hr','var(--red)']].forEach(([id,c])=>{const p=el('pattern',{id,patternUnits:'userSpaceOnUse',width:5*k,height:5*k,patternTransform:'rotate(45)'},defs);el('line',{x1:0,y1:0,x2:0,y2:5*k,stroke:c,'stroke-width':k*.8,'stroke-opacity':.55},p)});
  const pill=(g,x,y,txt,cls)=>{const d=document.createElement('span');d.className='pl '+cls;d.textContent=txt;d.style.left=x/s.w*100+'%';d.style.top=y/s.h*100+'%';g.appendChild(d)};
  let any=false;
  D.marks.forEach((m,mi)=>{if(m.screen!==cur||!m.measures.length)return;any=true;
    const g=el('g',{class:'ms','data-m':mi},svg),pg=document.createElement('div');pg.className='mp';pg.dataset.m=mi;P.appendChild(pg);
    m.measures.forEach(q=>{const c=q.bad?'var(--red)':'var(--ms)',bad=q.bad?' bad':'',L=q.label||'',t=6*k;
      const ln=(x1,y1,x2,y2,dash)=>el('line',Object.assign({x1,y1,x2,y2,stroke:c,'stroke-width':1},dash?{'stroke-dasharray':'4 3'}:{}),g);
      if(q.type==='gap'||q.type==='padding'){const [x,y,w,h]=q.box;
        el('rect',{x,y,width:w,height:h,fill:`url(#${q.bad?'hr':'hb'})`,stroke:c,'stroke-width':1,'stroke-dasharray':'3 3','fill-opacity':1},g);
        const dir=q.dir||(w<=h?'x':'y'),cx=x+w/2,cy=y+h/2;
        if(dir==='x'){ln(x,cy,x+w,cy);ln(x,cy-t/2,x,cy+t/2);ln(x+w,cy-t/2,x+w,cy+t/2)}
        else{ln(cx,y,cx,y+h);ln(cx-t/2,y,cx+t/2,y);ln(cx-t/2,y+h,cx+t/2,y+h)}
        if(L){const far=dir==='x'?w<36*k:h<20*k;pill(pg,dir==='x'?cx:(far?cx+28*k:cx),dir==='x'?(far?cy-14*k:cy):cy,L,bad)}}
      else if(q.type==='size'){const [x,y,w,h]=q.box;el('rect',{x,y,width:w,height:h,fill:'none',stroke:c,'stroke-width':1,'stroke-dasharray':'4 3'},g);
        if(L)pill(pg,x+w/2,y+h+12*k,L,'sz'+bad)}
      else if(q.type==='radius'){const [x,y,w,h]=q.box,rx=q.rx??q.r??0,ry=q.ry??q.r??0,cn=q.corner||'tr';
        const P2={tl:[x,y+ry,x+rx,y,1,-1,-1],tr:[x+w-rx,y,x+w,y+ry,1,1,-1],br:[x+w,y+h-ry,x+w-rx,y+h,1,1,1],bl:[x+rx,y+h,x,y+h-ry,1,-1,1]}[cn];
        el('path',{d:`M${P2[0]} ${P2[1]} A${rx} ${ry} 0 0 1 ${P2[2]} ${P2[3]}`,fill:'none',stroke:c,'stroke-width':1.5},g);
        const ox=cn[1]==='r'?x+w:x,oy=cn[0]==='b'?y+h:y;
        if(L)pill(pg,ox+P2[5]*22*k,oy+P2[6]*12*k,L,'sz'+bad)}
      else if(q.type==='line'){const [x1,y1]=q.from,[x2,y2]=q.to;ln(x1,y1,x2,y2,true);
        if(L)pill(pg,(x1+x2)/2,(y1+y2)/2,L,bad)}
    })});
  $('#mlegend').textContent=T.mlegend;$('#mlegend').classList.toggle('on',any);
}
function showMeasures(mi){document.querySelectorAll('.ms,.mp').forEach(e=>e.classList.toggle('on',mi!=null&&+e.dataset.m===mi))}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function applyFilter(){document.querySelectorAll('.mk').forEach(e=>{const m=D.marks[e.dataset.m];e.style.display=visible(m)?'':'none'})}
function showAll(){document.querySelectorAll('.mk').forEach(e=>e.classList.add('on'));unfocus()}
function unfocus(){document.querySelectorAll('.focus').forEach(e=>e.classList.remove('focus'));$('#layer').classList.remove('dim','measuring');showMeasures(null)}
function hideAll(){document.querySelectorAll('.mk').forEach(e=>e.classList.remove('on','focus'))}
function focus(mi,scroll,fromBox=false){
  if(scroll)setDomainCollapsed(D.marks[mi].domain,false);
  $('#layer').classList.add('dim');$('#layer').classList.toggle('measuring',D.marks[mi].measures.length>0);
  document.querySelectorAll('.mk').forEach(e=>{const on=+e.dataset.m===mi;e.classList.toggle('focus',on);if(on)e.classList.add('on')});
  document.querySelectorAll('.item').forEach(e=>e.classList.toggle('focus',+e.dataset.m===mi));showMeasures(mi);
  if(scroll){
    const box=document.querySelector('.mk[data-m="'+mi+'"]'),entry=document.querySelector('.item[data-m="'+mi+'"]');
    const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
    if(matchMedia('(max-width:900px)').matches){
      (fromBox?entry:box||entry)?.scrollIntoView({behavior,block:fromBox?'start':'center',inline:'nearest'});
    }else{
      for(const el of [box,entry])if(el){
        const pane=el.closest('.stage,aside'),rect=el.getBoundingClientRect();
        const top=rect.top-pane.getBoundingClientRect().top+pane.scrollTop;
        pane.scrollTo({behavior,top:top-Math.max(8,(pane.clientHeight-rect.height)/2)});
      }
    }
  }
}
function order(){return D.marks.map((m,i)=>[m,i]).filter(([m])=>visible(m)).map(([,i])=>i)}
function play(){stop();hideAll();const o=order();idx=-1;$('#play').textContent=T.pause;
  const step=()=>{idx++;if(idx>=o.length){stop();showAll();return}
    focus(o[idx],true);timer=setTimeout(step,idx===0?1400:2200)};timer=setTimeout(step,300)}
function stop(){if(timer)clearTimeout(timer);timer=null;$('#play').textContent=T.play}
function toggle(){timer?stop():play()}
function tabs(){const B=$('#tabs');if(D.screens.length<2){B.style.display='none';return}
  D.screens.forEach(s=>{const b=document.createElement('button');b.textContent=s.name;b.onclick=()=>{cur=s.id;stop();[...B.children].forEach(x=>x.classList.toggle('on',x===b));render();play()};if(s.id===cur)b.classList.add('on');B.appendChild(b)})}
$('#play').onclick=toggle;$('#replay').onclick=play;$('#all').onclick=()=>{stop();showAll()};
$('#filt').onchange=e=>{filt=e.target.value;stop();render();showAll()};
$('#locale').onclick=()=>{
  const selected=document.querySelector('.item.focus')?.dataset.m;
  const shown=new Set([...document.querySelectorAll('.mk.on')].map(e=>e.dataset.m));
  const panel=$('aside'),y=panel.scrollTop;
  const opened=[...panel.querySelectorAll('.more-toggle[aria-expanded=true]')].find(b=>b.getBoundingClientRect().bottom>panel.getBoundingClientRect().top&&b.getBoundingClientRect().top<Math.min(innerHeight,panel.getBoundingClientRect().bottom));
  const reading=opened?.getAttribute('aria-controls');
  const anchor=opened||[...panel.querySelectorAll('.item,.domain-heading')].find(e=>e.getBoundingClientRect().bottom>panel.getBoundingClientRect().top);
  const offset=anchor?anchor.offsetTop-y:0;
  const selector=reading?'[aria-controls="'+reading+'"]':anchor?.dataset.m!=null?'.item[data-m="'+anchor.dataset.m+'"]':anchor?'.domain-group[data-domain="'+anchor.parentNode.dataset.domain+'"] .domain-heading':null;
  localize(lang==='zh'?'en':'zh');render();
  document.querySelectorAll('.mk').forEach(e=>e.classList.toggle('on',shown.has(e.dataset.m)));
  if(selected!=null)focus(Number(selected),false);
  panel.scrollTop=selector?panel.querySelector(selector).offsetTop-offset:y;
  const active=$('#tabs .on');
  if(active)$('#tabs').scrollLeft=active.offsetLeft-20;
};
localize(lang);render();
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const f=document.querySelector('.item.focus');drawMeasures();if(f)showMeasures(+f.dataset.m)},150)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches){showAll()}else{play()}
"""


def build(spec, screens, marks):
    lang = "en" if str(spec.get("lang","zh")).lower().startswith("en") else "zh"
    t = TEXT.get(lang, TEXT["zh"])
    sevs = [s for s in FINDING_TYPES if any(m.get("finding_type") == s for m in marks)]
    opts = f'<option value="all">{html.escape(t["findings"])}</option>'
    opts += "".join(f'<option value="{s}">{html.escape(t["types"].get(s, s))}</option>' for s in sevs)
    if any(m["kind"] == "ai" for m in marks):
        opts += f'<option value="ai">{html.escape(t["ai"])}</option>'
    terms = {}
    for cn, en in TOPIC_LABELS.items():
        for alias in (cn, en, f"{en} ({cn})"):
            terms[alias] = {"zh":cn,"en":en}
    data = {"screens": screens, "marks": marks, "texts": TEXT, "lang":lang, "terms":terms,
            "title":spec.get("title",""), "subtitle":spec.get("subtitle",""),
            "translations":spec.get("translations",{}), "detailFields":DETAIL_FIELDS, "domainNames":DOMAIN_NAMES}
    payload = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
    title = html.escape(spec.get("title", "DesignLens"))
    sub = html.escape(spec.get("subtitle", ""))
    return f"""<!doctype html>
<html lang="{t['lang']}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><style>{CSS}</style></head><body>
<header><div><h1>{title}</h1><div class="sub" id="subtitle">{sub}</div></div>
<div class="ctrl"><button id="play" class="pri">{t['play']}</button><button id="replay">{t['replay']}</button><button id="all">{t['all']}</button>
<label><span class="sub" id="filter">{t['filter']}</span><select id="filt">{opts}</select></label><button id="locale" type="button"></button></div></header>
<div id="fallback" hidden></div>
<div class="tabs" id="tabs"></div>
<div class="wrap"><div class="stage"><div class="approx" id="approx"></div><div class="shot" id="shot"><img id="img" alt=""><div class="layer" id="layer"></div><svg class="meas" id="meas" preserveAspectRatio="none"></svg><div class="pills" id="pills"></div></div><div class="mlegend" id="mlegend"></div></div>
<aside><div class="hd"><span id="count"></span> · <span id="hint">{t['hint']}</span></div><div id="list"></div></aside></div>
<footer><span id="disclaimer">{t['disclaimer']}</span> · DesignLens · redline style adapted from unslop by @heydamir (CC BY 4.0)</footer>
<script>window.__DATA__={payload};</script><script>{JS}</script></body></html>"""


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    spec, screens, marks = load(sys.argv[1])
    out = build(spec, screens, marks)
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(out)
    drawn = sum(1 for m in marks if m["boxes"])
    print(f"wrote {sys.argv[2]}: {len(screens)} screen(s), {len(marks)} finding(s), {drawn} drawn")


if __name__ == "__main__":
    main()
