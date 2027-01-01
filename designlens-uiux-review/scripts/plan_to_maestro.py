#!/usr/bin/env python3
"""DesignLens: turn a native-app capture plan into Maestro flows.

Usage:
    python3 plan_to_maestro.py plan.json <out-dir>

plan.json:
{
  "target": {"appId": "com.example.tao", "platform": "ios"},   # or "android"
  "device": {"name": "iphone15", "scale": 3},                  # name used in file names; scale = px per pt/dp
  "themes": ["light", "dark"],
  "clearState": false,          # true: reset app data before every state
  "states": [
    {"id": "home-default"},
    {"id": "entry-form", "steps": [{"tap": "记一笔"}]},
    {"id": "entry-date-open", "steps": [{"tap": "记一笔"}, {"tapId": "date_field"}]},
    {"id": "entry-invalid", "steps": [{"tap": "记一笔"}, {"tap": "保存"}]},
    {"id": "bills-search-empty", "link": "taotao://bills",
     "steps": [{"tapId": "search"}, {"input": "zzzz"}, {"hideKeyboard": true}]},
    {"id": "bills-scrolled", "steps": [{"tap": "账单"}, {"scroll": true}]}
  ]
}

Steps: tap (visible text), tapId (accessibility id / resource id / testTag),
tapPoint ("50%,90%"), input (text), back, hideKeyboard, scroll, swipe
("up" | "down" | "left" | "right"), wait (ms, the longest to wait for
animations to settle), link (deep link).
A state's "link" opens a deep link after launching.

Writes to <out-dir>:
  capture-{theme}.yaml  one Maestro flow per theme; every state starts from a fresh launch
                        and ends with takeScreenshot "{state}-{device}-{theme}"
  run.sh                sets each theme on the simulator/emulator, runs the flow,
                        and restores the original theme
  manifest.json         the expected screenshot names, device scale and plan

The flows only open, tap, type and look. Don't add steps that pay, post,
send messages or sign in with real accounts. Nothing is written into the
app's project.
"""
import json
import os
import sys


def q(v):
    """A YAML double-quoted scalar (JSON strings are valid YAML)."""
    return json.dumps(str(v), ensure_ascii=False)


def step_lines(step):
    if not isinstance(step, dict) or len(step) != 1:
        raise ValueError(f"each step must be one key: {step!r}")
    (k, v), = step.items()
    if k == "tap":
        return [f"- tapOn: {q(v)}"]
    if k == "tapId":
        return ["- tapOn:", f"    id: {q(v)}"]
    if k == "tapPoint":
        return ["- tapOn:", f"    point: {q(v)}"]
    if k == "input":
        return [f"- inputText: {q(v)}"]
    if k == "back":
        return ["- back"]
    if k == "hideKeyboard":
        return ["- hideKeyboard"]
    if k == "scroll":
        return ["- scroll"]
    if k == "swipe":
        d = str(v).upper()
        if d not in {"UP", "DOWN", "LEFT", "RIGHT"}:
            raise ValueError(f"swipe direction must be up/down/left/right: {v!r}")
        return ["- swipe:", f"    direction: {d}"]
    if k == "wait":
        return ["- waitForAnimationToEnd:", f"    timeout: {int(v)}"]
    if k == "link":
        return [f"- openLink: {q(v)}"]
    raise ValueError(f"unknown step {k!r}")


def flow(plan, theme):
    t = plan["target"]
    dev = plan.get("device", {}).get("name", t.get("platform", "device"))
    out = [f"appId: {t['appId']}", "---"]
    for st in plan["states"]:
        sid = st["id"]
        out.append(f"# state: {sid}")
        out.append("- stopApp")
        if plan.get("clearState"):
            out += ["- launchApp:", "    clearState: true"]
        else:
            out.append("- launchApp")
        if st.get("link"):
            out.append(f"- openLink: {q(st['link'])}")
        out.append("- waitForAnimationToEnd")
        for s in st.get("steps", []):
            out += step_lines(s)
            out.append("- waitForAnimationToEnd")
        out.append(f"- takeScreenshot: {q(f'{sid}-{dev}-{theme}')}")
    return "\n".join(out) + "\n"


THEME_CMD = {
    "ios": {
        "light": "xcrun simctl ui booted appearance light",
        "dark": "xcrun simctl ui booted appearance dark",
        "save": 'ORIG_THEME=$(xcrun simctl ui booted appearance 2>/dev/null || echo light)',
        "restore": 'xcrun simctl ui booted appearance "$ORIG_THEME"',
    },
    "android": {
        "light": "adb shell cmd uimode night no",
        "dark": "adb shell cmd uimode night yes",
        "save": 'ORIG_THEME=$(adb shell cmd uimode night | grep -q yes && echo yes || echo no)',
        "restore": 'adb shell cmd uimode night "$ORIG_THEME"',
    },
}


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)
    plan_path, out_dir = sys.argv[1], sys.argv[2]
    plan = json.load(open(plan_path, encoding="utf-8"))
    t = plan.get("target", {})
    if not t.get("appId") or t.get("platform") not in THEME_CMD:
        sys.exit('plan.target needs "appId" and "platform": "ios" or "android"')
    if not plan.get("states"):
        sys.exit("plan.states is empty")
    ids = [s["id"] for s in plan["states"]]
    if len(ids) != len(set(ids)):
        sys.exit("state ids must be unique")
    os.makedirs(out_dir, exist_ok=True)
    themes = plan.get("themes") or ["light"]
    cmds = THEME_CMD[t["platform"]]
    dev = plan.get("device", {}).get("name", t["platform"])
    run = ["#!/usr/bin/env bash", "# Run from this folder; screenshots are written here.", "set -e", cmds["save"],
           f"trap '{cmds['restore']}' EXIT  # restore the original theme even if a flow fails"]
    names = []
    for th in themes:
        if th not in ("light", "dark"):
            sys.exit(f"unknown theme {th!r}")
        f = f"capture-{th}.yaml"
        open(os.path.join(out_dir, f), "w", encoding="utf-8").write(flow(plan, th))
        run += [cmds[th], f"maestro test {f}"]
        names += [f"{s}-{dev}-{th}.png" for s in ids]
    run += ['echo "done: screenshots are in $(pwd)"']
    rp = os.path.join(out_dir, "run.sh")
    open(rp, "w", encoding="utf-8").write("\n".join(run) + "\n")
    os.chmod(rp, 0o755)
    json.dump({"plan": plan, "device": plan.get("device", {}), "screenshots": names},
              open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(f"wrote {len(themes)} flow(s), run.sh and manifest.json ({len(names)} screenshots expected) to {out_dir}")


if __name__ == "__main__":
    main()
