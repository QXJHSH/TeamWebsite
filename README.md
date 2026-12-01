# FRC Team 10114 Phantom Talons 官方形象網站

本專案為 **FRC Team 10114 Phantom Talons** 的團隊形象網站（第一階段：網站骨架 + Impact 範本頁），採用 **Astro** 靜態網站架構，支援圖片自動壓縮 / WebP 轉換 / Lazy Load，並可一鍵部署至 **Vercel**。

所有頁面文字與圖片皆從 `內容/` 資料夾自動讀取，**無須修改程式碼即可新增或更新內容**。

---

## 本機預覽方式

1. 確認已安裝 **Node.js**（建議 v20 以上）。
2. 在專案根目錄開啟終端機，安裝套件並啟動開發伺服器：
   ```bash
   npm install
   npm run dev
   ```
3. 開啟瀏覽器前往終端機顯示的網址（預設為 `http://localhost:4321`）。
4. 若要測試正式建置輸出（與 Vercel 相同）：
   ```bash
   npm run build
   npm run preview
   ```

> **Windows + Google 雲端硬碟提示**：若專案放在 Google 雲端硬碟虛擬磁碟（如 `I:\我的雲端硬碟\...`）中執行 `npm install`，雲端硬碟同步鎖定可能會導致 `TAR_ENTRY_ERROR` / `EBADF`。建議將 Git 專案 clone 到本機硬碟（例如 `C:\Projects\FRC_TeamWebsite`）進行本機開發與預覽，完成後再 `git push` 至 GitHub。

---

## 如何新增一個頁面（以在 `01_Impact` 下新增子頁面為例）

1. 在 `內容/01_Impact/` 下新增資料夾，使用**兩位數前綴**決定頁籤順序，例如：
   ```text
   內容/01_Impact/05_社區競賽/
   ```
2. 在新資料夾內建立以下內容：
   - `en.md`（必填）：填入英文內容與 `frontmatter`（務必設定英文 `slug` 與 `order`）：
     ```markdown
     ---
     title: "Community Scrimmage"
     subtitle: "Local practice matches welcoming rookie and neighboring teams."
     heroImage: "hero.jpg"
     slug: "community-scrimmage"
     order: 5
     cardDescription: "Short summary shown on the Impact Overview card."
     highlights:
       - label: "Teams Joined"
         value: 0
         suffix: ""
     activities:
       - date: "2026-08"
         title: "Summer Alliance Scrimmage"
         location: "School Gym"
         description: "Full-field practice and robot inspection workshop."
     ctaText: "Join Next Scrimmage"
     ctaLink: "/contact-us"
     ---

     Introduction paragraph in Markdown...
     ```
   - `zh.md`（選填）：中文版內容；若留空，切換為中文時會自動顯示英文。
   - `說明.md`：記錄此資料夾用途與圖片規格。
   - `照片/`：放入 `hero.jpg`（建議 `1920 x 800 px`）與活動照片（如 `gallery-01.jpg`，建議 `1200 x 800 px`）。放入 `照片/` 的非 `hero` 圖片會自動顯示在頁面「照片牆」。
3. 重新啟動 `npm run dev` 或建置，新頁面（`/impact/community-scrimmage`）與上方子頁籤會自動出現。

---

## 如何新增一個主題

1. 在 `內容/` 下新增資料夾，以**兩位數前綴**決定漢堡選單順序，例如：
   ```text
   內容/09_Awards/
   ```
2. **單一頁面主題**：直接在 `內容/09_Awards/` 內建立 `en.md`（設定 `slug: "awards"`、`order: 9`、`title`、`subtitle`、`heroImage`）、`zh.md`、`說明.md` 與 `照片/`。
3. **多子頁主題**：在 `內容/09_Awards/` 下建立 `00_Overview/`、`01_Regional/` 等子資料夾（比照 `01_Impact/` 結構）。
4. 完成後，漢堡選單、首頁主題卡片與網址路由（`/awards`）皆會自動產生。

---

## 更換隊徽與主題色

- 所有配色集中於 `src/styles/global.css` 的 `:root` CSS 變數（包含 `--color-accent: #FF6B00`），未來取得正式隊徽色碼後只需修改該處即可全站套用。
- 導覽列隊徽目前為 SVG 佔位圖（位於 `src/components/Navbar.astro`），可直接替換為正式隊徽圖片或 SVG。

---

## 部署到 Vercel

1. 將此專案推送至 GitHub Repository。
2. 至 [Vercel](https://vercel.com/) 匯入該 GitHub Repository。
3. Framework Preset 選擇 **Astro**（Build Command：`npm run build`，Output Directory：`dist`），無需任何環境變數或金鑰即可完成靜態部署。
