// api/ai.js  (Vercel Node function)
export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  
    try {
      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) return res.status(500).json({ error: "missing_openai_key" });
  
      const { prompt, messages } = req.body || {};
  
      const body = messages
        ? { model: "gpt-3.5-turbo", messages, temperature: 0.6 }
        : {
            model: "gpt-3.5-turbo",
            messages: [
              { role: "system", content: "You help citizens write clear, concise, formal hardship statements." },
              { role: "user", content: String(prompt || "") }
            ],
            temperature: 0.6
          };
  
      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
        body: JSON.stringify(body),
      });
  
      if (!r.ok) {
        const text = await r.text();
        return res.status(502).json({ error: "openai_bad_response", details: text });
      }
  
      const data = await r.json();
      const suggestion = data?.choices?.[0]?.message?.content?.trim() || "";
      return res.status(200).json({ suggestion });
    } catch (e) {
      return res.status(500).json({ error: "ai_failed" });
    }
  }
  