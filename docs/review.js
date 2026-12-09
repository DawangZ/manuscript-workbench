"use strict";

const units = [
  {
    id: "IV02", chapter: "第四章 · 结果与讨论", title: "典型场景验证",
    question: "在相同任务要求下，与已有方法相比，所提方法的优势主要体现在哪些方面？哪些对比结果支持这一判断？",
    claim: "低分辨率下方法 A 与基线分别用时 8 ms 和 10 ms。高分辨率下两者分别用时 18 ms 和 20 ms。",
    suggestion: "低分辨率下，方法 A 比基线快 2 ms（8 ms 对 10 ms）。修正计时起点后，高分辨率下方法 A 用时 22 ms，比基线慢 2 ms。"
  },
  {
    id: "V02", chapter: "第五章 · 结论", title: "实际效果总结",
    question: "哪些代表性结果最能说明效果及其边界？",
    claim: "方法 A 的耗时优势在提高分辨率后仍然保持。",
    suggestion: "方法 A 仅在本次低分辨率测试中用时较短。在本次高分辨率测试中，基线的编码耗时更低。"
  },
  {
    id: "摘要", chapter: "摘要", title: "主要发现",
    question: "摘要中的概括是否覆盖了两组复测结果？",
    claim: "在两种测试分辨率下，方法 A 的编码耗时均低于基线。",
    suggestion: "在所测的两种分辨率下，方法 A 的编码耗时相对基线分别减少 2 ms 和增加 2 ms。"
  }
];

const key = "manuscript-workbench:encoding-review:1";
const el = id => document.getElementById(id);
let records = {};
let current = units[0];
let persistent = true;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && typeof saved === "object") records = saved;
} catch { persistent = false; }

function record(unit) {
  const saved = records[unit.id] || {};
  return {note: typeof saved.note === "string" ? saved.note : "",
    decision: ["已采用", "退回修改"].includes(saved.decision) ? saved.decision : "待审阅"};
}

function navigation() {
  const nav = el("units");
  nav.replaceChildren();
  for (const unit of units) {
    const group = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = unit.chapter;
    const button = document.createElement("button");
    button.className = "unit";
    button.setAttribute("aria-current", String(current === unit));
    button.textContent = unit.id === "摘要" ? unit.title : unit.id + " · " + unit.title;
    const badge = document.createElement("small");
    badge.textContent = record(unit).decision;
    button.append(badge);
    button.onclick = () => show(unit, true);
    group.append(heading, button);
    nav.append(group);
  }
  el("progress").textContent = "已审阅 " + units.filter(u => record(u).decision !== "待审阅").length + " / " + units.length + " 处";
}

function show(unit, focus = false) {
  current = unit;
  const saved = record(unit);
  el("location").textContent = unit.chapter;
  el("title").textContent = unit.title;
  el("question").textContent = unit.question;
  el("question").previousElementSibling.textContent = unit.id === "摘要" ? "关联审阅题" : "固定审阅题";
  el("claim").textContent = saved.decision === "已采用" ? unit.suggestion : unit.claim;
  el("suggestion").textContent = unit.suggestion;
  el("proposal").open = false;
  el("note").value = saved.note;
  el("message").textContent = persistent ? saved.decision : "当前浏览器未能保存，请在离开前导出意见。";
  el("undo").hidden = saved.decision === "待审阅";
  navigation();
  if (focus) {
    el("title").tabIndex = -1;
    el("title").focus();
  }
}

function save(decision, redraw) {
  records[current.id] = {note: el("note").value, decision};
  try { localStorage.setItem(key, JSON.stringify(records)); persistent = true; }
  catch { persistent = false; }
  if (redraw) show(current);
  else el("message").textContent = persistent ? "意见已保存在此浏览器。" : "请在离开前导出意见。";
}

el("note").oninput = () => save(record(current).decision, false);
el("accept").onclick = () => save("已采用", true);
el("return").onclick = () => save("退回修改", true);
el("undo").onclick = () => save("待审阅", true);
el("export").onclick = () => {
  const lines = ["# 编码耗时复测 · 审阅意见", "", "虚构示例 · 结构版本 1", ""];
  for (const unit of units) {
    const saved = record(unit);
    lines.push("## " + unit.id + " · " + unit.title, "", "审阅题：" + unit.question,
      "原文：" + unit.claim, "建议：" + unit.suggestion, "决定：" + saved.decision,
      "作者意见：" + (saved.note || "无"), "");
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([lines.join("\n")], {type:"text/markdown;charset=utf-8"}));
  link.download = "编码耗时复测-审阅意见.md";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

show(current);
