module.exports = (req, res) => {
  res.setHeader("Cache-Control", "private, max-age=300");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  let config = null;
  if (process.env.FIREBASE_CONFIG_JSON) {
    try {
      config = JSON.parse(process.env.FIREBASE_CONFIG_JSON);
    } catch {
      res.status(500).json({ error: "Invalid FIREBASE_CONFIG_JSON" });
      return;
    }
  } else if (process.env.FIREBASE_API_KEY && process.env.FIREBASE_DATABASE_URL) {
    config = {
      apiKey: process.env.FIREBASE_API_KEY,
      authDomain: process.env.FIREBASE_AUTH_DOMAIN || "",
      databaseURL: process.env.FIREBASE_DATABASE_URL,
      projectId: process.env.FIREBASE_PROJECT_ID || "",
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "",
      messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "",
      appId: process.env.FIREBASE_APP_ID || "",
      measurementId: process.env.FIREBASE_MEASUREMENT_ID || ""
    };
  }

  if (!config || !config.apiKey || !config.databaseURL) {
    res.status(200).json({});
    return;
  }

  res.status(200).json(config);
};
