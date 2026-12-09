import "dotenv/config";
import express from "express";
import OpenAI from "openai";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/chat", async (req, res) => {
  try {
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "Bir mesaj yazmalısın." });
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "OPENAI_API_KEY ayarlanmamış. .env dosyasını kontrol et." });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.2-sol",
      instructions: "Türkçe konuşan, yardımcı, açık ve samimi bir yapay zeka asistanısın. Kullanıcı başka dil istemedikçe Türkçe cevap ver.",
      input: message
    });

    res.json({ reply: response.output_text || "Yanıt oluşturulamadı." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Bir hata oluştu. API anahtarını, model erişimini ve internet bağlantını kontrol et." });
  }
});

app.listen(port, () => console.log(`Site hazır: http://localhost:${port}`));
