import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const API_KEY = "AIzaSyCkimbQDbFMEu8trbx6SkRrLtIB9_g14Es";


app.post("/chat", async (req, res) => {
  try {

    const { message } = req.body;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: message }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (data.error) {
      return res.json({
        reply: "Gemini Error: " + data.error.message
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response from Gemini.";

    res.json({ reply });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      reply: "Server error."
    });

  }
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
