import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const htmlPath = resolve(root, "index.html");
const cssPath = resolve(root, "assets", "app.css");

const failures = [];

if (!existsSync(htmlPath)) {
  failures.push("找不到 index.html");
}

if (!existsSync(cssPath)) {
  failures.push("找不到編譯後的 assets/app.css，請先執行 pnpm build");
}

if (failures.length === 0) {
  const html = readFileSync(htmlPath, "utf8");

  const requiredSnippets = [
    "変化の中で、",
    "USPACE",
    "Backer-Founder",
    "INSIDE",
    "TEDxNTUST",
    "日本でお会いできたら嬉しいです",
  ];

  for (const snippet of requiredSnippets) {
    if (!html.includes(snippet)) {
      failures.push(`頁面缺少必要內容：${snippet}`);
    }
  }

  const ids = ["about", "ventures", "mentor", "contact"];
  for (const id of ids) {
    if (!html.includes(`id="${id}"`)) {
      failures.push(`缺少段落錨點：${id}`);
    }
  }
}

if (failures.length > 0) {
  console.error("Test 失敗：");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Test 通過");
