const express = require("express");

const router = express.Router();

const geminiUrl = process.env.GEMINI_SERVICE_URL || "http://localhost:8080/gemini";

router.post("/chat", async (req, res) => {
  const prompt = req.body?.prompt;
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 2000) {
    return res
      .status(400)
      .json({ message: "Ask a question of up to 2,000 characters." });
  }

  try {
    const response = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    if (!response.ok || !data.reply) {
      throw new Error(data.error || `Gemini service: ${response.status}`);
    }
    res.json({ response: data.reply });
  } catch (error) {
    console.error("The coach couldn't answer:", error.message);
    res.status(502).json({ message: "The coach couldn't answer." });
  }
});

module.exports = router;
