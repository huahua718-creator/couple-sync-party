# 默契大考驗：派對互動版 ♥

輕量級、免安裝、單一 `index.html` 架構的雙人默契互動網頁遊戲，不限關係——**夫妻、戀人、閨蜜好友、兄弟死黨**都能玩！結合 **Firebase Realtime Database** 實現多裝置即時同步與斷線自動重連。

## 特色亮點

- **不限對象・4 大關係主題一鍵切換**：
  - 💍 夫妻紀念日 / 💘 戀人約會 / 👯 閨蜜好友 / 🍻 兄弟死黨（自動套用專屬標題、預設稱呼、頭像與小約定，皆可自由修改）。
- **兩種題型・三種玩法**：
  - **🎯 選擇題默契賽（秒開玩）**：免打字！直接從內建 34 題夫妻默契選擇題庫（如「連假出國去哪玩？」「深夜宵夜首選？」「誰比較會…」等）抽 10 題開玩，揭曉時系統自動比對兩人答案是否一致！
  - **🗳️ 自訂選擇題模式**：雙方各自出 5 題選擇題（支援 🎲 隨機抽題、📚 選擇題庫挑選與自訂 2～4 個選項）。
  - **✍️ 簡答／選擇題混搭模式**：雙方各自秘密出 5 題，每題可自由切換簡答題或選擇題（內建 73 題雙題庫：選擇 34 題＋簡答 39 題，另有「關於我」題庫 36 題供慶生／同樂會使用）。
  - **🎂 慶生主題《誰最懂壽星？》**：以「關於我」題庫出題，建議 10 題照「4 題暖身送分 ＋ 4 題好友區分 ＋ 2 題骨灰級決勝」挑選；同分時可用同樂會靈感題庫的數字估計題（去過幾個國家／搬過幾次家／相簿幾張照片）決勝，全場票選題（誰最像壽星等）由壽星現場公布正解。
- **雙遊玩模式**：
  - **模式 A：大屏派對模式（3 裝置）** — 平板／電腦當主控大屏，兩位玩家用手機掃碼作答。
  - **模式 B：雙手機極簡模式（2 裝置）** — 房主手機兼任玩家 1 並控制揭曉節奏，夥伴手機掃碼或點連結同步遊玩。
- **YouTube 背景音樂＋Web Audio 互動音效＋玫瑰金箔刮刮樂＋紀念拍立得匯出**。
- **開箱即測（免 Firebase 體驗模式）**：未填入 `FIREBASE_CONFIG` 時自動啟用本機多分頁同步模式，填入 Firebase 設定後即自動跨裝置連線。

---

## Firebase 即時同步設定（免費 Spark 方案）

1. 前往 [Firebase Console](https://console.firebase.google.com/) 建立專案。
2. 左側選單進入 **Build → Realtime Database → Create Database**（建議選擇新加坡 `asia-southeast1`）。
3. 切換到 **Rules** 分頁，貼上本專案內的 `database.rules.json` 並點擊 **Publish**。
4. 進入 **Project Settings → General**，新增 Web App（`</>`）取得 `firebaseConfig`。
5. **請勿將真實金鑰直接寫進 `index.html` 上傳至 GitHub**，請依環境擇一設定：
   - **本機測試**：複製 `firebase-config.example.js` 為 `firebase-config.js`（已加入 `.gitignore`，不會上傳至 GitHub）並填入你的 `firebaseConfig`。
   - **Vercel 正式部署**：在 Vercel 專案設定以下環境變數（系統會透過 `/api/firebase-config` 動態載入）：
     - `FIREBASE_API_KEY`
     - `FIREBASE_AUTH_DOMAIN`
     - `FIREBASE_DATABASE_URL`
     - `FIREBASE_PROJECT_ID`
     - `FIREBASE_STORAGE_BUCKET`
     - `FIREBASE_MESSAGING_SENDER_ID`
     - `FIREBASE_APP_ID`
     - `FIREBASE_MEASUREMENT_ID`
     - `LIFF_ID`（選填，啟用 LINE LIFF 雙手機專屬版 `liff.html` 時設定）
     - `GEMINI_API_KEY`（選填，啟用 Gemini AI 自動生成干擾選項 `/api/generate-distractors` 時設定）

---

## LINE LIFF 雙手機專屬版設定（與大屏網頁版平行運作）

本專案提供兩個平行入口，共用同一套遊戲引擎（`app.js`）與 Firebase 即時資料庫：
- **網頁大屏／雙模式入口**：`https://<你的網域>/`（`index.html`）
- **LINE LIFF 雙手機專屬入口**：`https://<你的網域>/liff.html`

設定步驟：
1. 前往 [LINE Developers Console](https://developers.line.biz/console/) 建立一個 **LINE Login Channel**。
2. 進入 **LIFF** 分頁 → 點選 **Add** 新增 LIFF App：
   - **Size**：建議選 `Full`
   - **Endpoint URL**：填入 `https://<你的 Vercel 網域>/liff.html`
   - **Scopes**：勾選 `profile`、`openid`
   - **Module mode / Share target picker**：開啟 **Share target picker**（才能使用「💚 用 LINE 傳送邀請卡片給好友」一鍵分享！）
3. 複製產生的 **LIFF ID**（格式如 `200xxxxxxx-xxxxxxxx`）。
4. 回到 Vercel 專案設定 → **Environment Variables** 新增 `LIFF_ID` 並重新部署（Redeploy）即可！
