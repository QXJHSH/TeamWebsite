# AGENTS.md — FRC 10114 Phantom Talons 官網

開工前先讀完本檔。每次任務的【最終版】只寫「這次要改什麼」；沒寫到的一律照本檔。和本檔衝突時，以【最終版】為準，並在回報裡註明。

## 專案
- Astro + Vercel，`main` 推上去就自動部署正式站 https://www.frc10114.com/
- 工作目錄：`C:\tmp\TeamWebsite`
- 內容來源：repo 內的 `內容/` 資料夾（文案 .md 與照片）
- 活動照片原檔：`I:\我的雲端硬碟\#【FRC10114】活動照片\`
- 改之前先讀現有頁面、元件、CSS 變數，沿用既有寫法，不另起爐灶

## 設計規範
- 黑橘白配色，強調色 `#F29944`；只用現有 CSS 變數，不新增色系
- Hero：全幅照片；大標題用英文，上方放橘色英文 eyebrow
- 全站中英雙語：用 `i18n-en` / `i18n-zh` span，英文要完整，不能只翻一半（給國際評審和贊助商看）
- 每頁都要接回 Impact 主軸「From One Nest to Many」
- 版面：8pt 網格；用字重、字級、明度做層級，少用框線和陰影
- 無障礙：文字對比至少 WCAG AA；按鈕與觸控區 ≥ 44px；可互動元件要有鍵盤 focus 樣式
- 動態：轉場 150–300ms，`cubic-bezier(0.16, 1, 0.3, 1)`；`prefers-reduced-motion` 時不做動畫
- 手機優先（390），再擴充到桌機（1440）

## 名稱寫法
- 隊名一律寫 `FRC 10114 Phantom Talons`，不翻成中文
- 學校：`New Taipei Municipal Jinhe High School`（Jinhe，不是 Jinghe）

## 內容規則
- 文案、數字、名字、照片只能來自 `內容/` 或 Nn 提供的資料，不准自行編造
- 缺資料就停下回報，不放「待補」或假資料
- 學生只用團體照與活動照：不放個人姓名、不放個人特寫
- 不放老師姓名或電話
- 圖片中看得到的姓名（名牌、視訊會議畫面、螢幕）、制服上的學號都要打馬賽克，打不乾淨就整張不用
- 不放學校統編
- 贊助頁的匯款資訊只放銀行代碼和帳號

## 圖片
- Hero 原圖寬度至少 2400px
- Hero 處理：sharp `.rotate()` → 移除 EXIF → 保留原寬、最大 3200px → quality 85
- 相簿照片：`.rotate()` → 長邊 1600px → quality 82 → 移除 EXIF
- Astro image 寬度最大到 3200、quality 85，避免 Retina 模糊；其餘圖片用 lazy load
- 人臉要在標題以外的安全區；標題壓到臉就回報，不要自己裁切
- 打碼範圍四邊各多留 20px，放大確認讀不出字，並存放大裁切圖給人檢查

## 素材登記
- 用到的照片或影片，都要記到 Google 試算表「活動照片素材索引」的「已使用素材」分頁
- 替換或重新打碼的舊素材，在原列註記「已替換」或「已重新打碼」
- 沒有權限寫試算表時，在回報裡列出每張的原檔路徑和 repo 內的路徑，由 IAN 登記

## Git 規則
- 一次只下一個指令，不用 `&&`
- 開工前分開執行：`git status`、`git log -1 --oneline`、`git fetch origin`、`git status -sb`
  - 工作區不乾淨，或跟 `origin/main` 不一致：停下回報，不要 pull，也不要 stash
- 只 `git add` 指定路徑；不准 `git add -A` 或 `git add .`
- 不准 rebase、force push、`reset --hard`、`git clean`
- 不寫任何密碼、金鑰、token

## 結尾流程（每次都一樣）
1. `npm run build`，0 errors 才能繼續；失敗就停下回報錯誤
2. 截圖：改到的頁面 1440 與 390 寬、中英各一，存到【最終版】指定的資料夾
3. `git add <指定路徑>`（一個一個加）
4. `git commit -m "<【最終版】給的訊息>"`
5. `git push origin main`
6. 回報：commit hash、build 結果（頁數、錯誤數）、改了哪些檔案、截圖路徑、素材登記的列號

## 回報格式
- 用繁體中文
- 逐項對照【最終版】的編號，寫「做了什麼」和「在哪個檔案」
- 沒做到或有疑慮的放最前面