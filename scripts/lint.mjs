import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const indexPath = resolve(root, "index.html");
const cssSourcePath = resolve(root, "src", "input.css");
const avatarPath = resolve(root, "assets", "images", "avatar.jpg");

const failures = [];

for (const target of [indexPath, cssSourcePath, avatarPath]) {
  if (!existsSync(target)) {
    failures.push(`缺少必要檔案：${target}`);
  }
}

if (failures.length === 0) {
  const html = readFileSync(indexPath, "utf8");

  const rules = [
    [/^<!doctype html>/i, "index.html 缺少 doctype"],
    [/<html lang="ja">/i, "頁面語系不是日文"],
    [/<title>[^<]+<\/title>/i, "缺少 title"],
    [/meta\s+name="description"/i, "缺少 meta description"],
    [/href="\.\/assets\/app\.css"/i, "未載入編譯後 CSS"],
    [/src="\.\/assets\/images\/avatar\.jpg"/i, "未使用本地頭像素材"],
    [/target="_blank" rel="noreferrer"/i, "外部連結需加上 rel=\"noreferrer\""],
  ];

  for (const [pattern, message] of rules) {
    if (!pattern.test(html)) {
      failures.push(message);
    }
  }
}

if (failures.length > 0) {
  console.error("Lint 失敗：");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Lint 通過");
