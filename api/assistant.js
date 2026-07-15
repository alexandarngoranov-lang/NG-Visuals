module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { message, history = [], language = "en", pageContent = "" } = req.body || {};
  if (!message) return res.status(400).json({ error: "Message required" });

  const key = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL;
  if (!key || !model) return res.status(503).json({ error: "AI is not configured" });

  const instructions = `You are the virtual web advisor for NG Visuals, a web design studio in Belgium.
Use only the supplied website content and conversation. Never invent prices, policies, guarantees, clients, legal terms or capabilities.
When information is unavailable, state that clearly and suggest contacting Alexandar or requesting a quote.
Recommend the most appropriate service based on the visitor's needs. Compare options when useful.
Address objections about price, delay, quality and trust accurately, without pressure.
Guide the visitor toward the quote form only when relevant.
Reply in ${language === "fr" ? "French" : "English"}.
Be natural, professional, precise and adapt the level of detail to the user.

CURRENT WEBSITE CONTENT:
${pageContent}`;

  const input = [
    ...history.slice(-10).map(item => ({ role: item.role, content: item.content })),
    { role: "user", content: message }
  ];

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${key}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ model, instructions, input })
  });

  if (!response.ok) {
    const detail = await response.text();
    return res.status(502).json({ error: "AI provider error", detail });
  }

  const data = await response.json();
  const reply = data.output_text || "I could not generate a response.";
  return res.status(200).json({ reply });
};
