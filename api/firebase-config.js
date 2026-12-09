module.exports = (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  let fromJson = {};
  if (process.env.FIREBASE_CONFIG_JSON) {
    try {
      fromJson = JSON.parse(process.env.FIREBASE_CONFIG_JSON);
    } catch {
      fromJson = {};
    }
  }

  const config = {
    apiKey: process.env.FIREBASE_API_KEY || fromJson.apiKey || "",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || fromJson.authDomain || "",
    databaseURL: process.env.FIREBASE_DATABASE_URL || fromJson.databaseURL || "",
    projectId: process.env.FIREBASE_PROJECT_ID || fromJson.projectId || "",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || fromJson.storageBucket || "",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || fromJson.messagingSenderId || "",
    appId: process.env.FIREBASE_APP_ID || fromJson.appId || "",
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || fromJson.measurementId || "",
    liffId: process.env.LIFF_ID || fromJson.liffId || ""
  };

  if (!config.apiKey || !config.databaseURL) {
    return res.status(200).json(config.liffId ? { liffId: config.liffId } : {});
  }

  return res.status(200).json(config);
};
