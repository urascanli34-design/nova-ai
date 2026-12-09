
import "dotenv/config";
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const message = typeof req.body.message === "string"
      ? req.body.message.trim()
      : "";

    if (!message) {
      return res.status(400).json({ error: "Bir mesaj yazmalısın." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Gemini API anahtarı eksik." });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: "Türkçe konuşan, yardımcı ve samimi bir yapay zeka asistanısın."
      }
    });

    res.json({ reply: response.text || "Yanıt oluşturulamadı." });
  } catch (error) {
    console.error("Gemini hatası:", error);
    res.status(500).json({
      error: "Gemini bağlantısında hata oluştu. API anahtarını ve model erişimini kontrol et."
    });
  }
});

app.listen(port, () => {
  console.log(`Nova AI hazır: ${port}`);
});

