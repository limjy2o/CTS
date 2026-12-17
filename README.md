# L3–L5 單字分類

純靜態網站，不需要建置，直接放到 GitHub Pages 就能用。

## 檔案
- `index.html`：主程式
- `words.txt`、`lesson.txt`、`root.txt`、`prefix.txt`、`spell.txt`、`syn.txt`：各分頁的題庫（Tab 分隔）
- `audio/`：預錄發音（Kokoro af_heart），沒有音檔的字會自動改用系統語音
- `sw.js`、`manifest.webmanifest`、`icon-*.png`：離線快取與「加入主畫面」

## 更新題庫
直接改對應的 `.txt` 檔，commit、push 即可。新增的單字如果不在 `audio/` 裡，會用系統語音。
