import groq from "../config/groq.js";
import Chat from "../models/Chat.js";

export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    // Save user message
    await Chat.create({ role: "user", content: message });

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are a helpful AI assistant." },
        { role: "user", content: message },
      ],
    });

    const reply = completion.choices[0].message.content;

    // Save AI response
    await Chat.create({ role: "assistant", content: reply });

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: "AI response failed" });
  }
};
