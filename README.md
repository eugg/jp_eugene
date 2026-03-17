# JP Eugene Intro

這是一個可直接部署到 Cloudflare Pages 的靜態單頁網站。

## 使用方式

1. 安裝依賴：`pnpm i`
2. 編譯樣式：`pnpm build`
3. 本地預覽：`pnpm preview`
4. 執行檢查：`pnpm lint && pnpm test`

## 本地執行

不要直接雙擊 `index.html` 用 `file://` 開啟，建議用本地靜態伺服器：

1. `pnpm i`
2. `pnpm build`
3. `pnpm preview`
4. 打開 `http://localhost:4173`

## 部署建議

- Framework preset: `None`
- Build command: `pnpm i && pnpm build`
- Output directory: `.`

主要入口為 `index.html`，樣式輸出為 `assets/app.css`。
