// 複製此檔案為 firebase-config.js（已列入 .gitignore，不會上傳至 GitHub）
// 並填入你的 Firebase Web App 設定，即可於本機直接連線 Firebase
window.__FIREBASE_CONFIG__ = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000",
  measurementId: "G-XXXXXXXXXX"
};

// 選填：若要在本機測試 LINE LIFF 雙手機版（liff.html），可填入你的 LIFF ID
// 正式部署請直接於 Vercel 設定 LIFF_ID 環境變數，勿將真實值提交至 GitHub
window.__LIFF_ID__ = "";
