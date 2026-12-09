module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!apiKey) {
    return res.status(503).json({ error: "GEMINI_API_KEY not configured" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const question = String(body.question || "").trim().slice(0, 300);
    const answer = String(body.answer || "").trim().slice(0, 120);
    const avoid = Array.isArray(body.avoid) ? body.avoid.map(x => String(x || "").trim()).filter(Boolean).slice(0, 6) : [];

    if (!answer) {
      return res.status(400).json({ error: "Missing answer" });
    }

    const promptLines = [
      question ? `題目：${question}` : "題目：派對默契選擇題",
      `正確答案：${answer}`
    ];
    if (avoid.length > 0) {
      promptLines.push(`請避開以下已經出現過的選項：${avoid.join("、")}`);
    }

    const geminiRes = await fetch("https://generativelanguage.googleapis.com/v1/interactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        model: "gemini-3.5-flash-lite",
        store: false,
        system_instruction:
          "你是台灣派對與同樂會遊戲的出題助手。請根據題目與正確答案，生成 3 個自然、有趣、似是而非但絕不與正確答案重複或同義的繁體中文干擾選項。選項的字數、格式與風格需貼近正確答案。只回傳符合 JSON Schema 的結果。",
        input: promptLines.join("\n"),
        response_format: {
          type: "object",
          properties: {
            distractors: {
              type: "array",
              items: { type: "string" },
              minItems: 3,
              maxItems: 3
            }
          },
          required: ["distractors"]
        }
      })
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text().catch(() => "");
      return res.status(502).json({ error: "Gemini API error", status: geminiRes.status, detail: errText.slice(0, 200) });
    }

    const data = await geminiRes.json();
    const outputStep = (data.steps || []).slice().reverse().find(s => s.type === "model_output");
    const rawText = (outputStep?.content || []).map(c => c.text || "").join("").trim();
    const parsed = JSON.parse(rawText);
    const cleaned = (Array.isArray(parsed.distractors) ? parsed.distractors : [])
      .map(s => String(s || "").trim())
      .filter(s => s && s !== answer);

    const unique = [...new Set(cleaned)].slice(0, 3);
    return res.status(200).json({ distractors: unique, source: "gemini" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to generate distractors", detail: err?.message || String(err) });
  }
};
