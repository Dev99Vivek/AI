export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "The server AI integration is not configured." });
  }

  const prompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
  if (!prompt || prompt.length > 12000) {
    return res.status(400).json({ error: "Prompt must contain 1–12000 characters." });
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  try {
    const providerResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    const payload = await providerResponse.json().catch(() => ({}));
    if (!providerResponse.ok) {
      console.error("Gemini provider request failed:", providerResponse.status);
      return res.status(502).json({ error: "The AI provider request failed. Check the server configuration and model access." });
    }

    const text = payload.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!text) {
      return res.status(502).json({ error: "The AI provider returned an empty response." });
    }

    return res.status(200).json({ text });
  } catch (error) {
    console.error("Gemini proxy error:", error);
    return res.status(500).json({ error: "The AI service is temporarily unavailable." });
  }
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "16kb",
    },
  },
};
