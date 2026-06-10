require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Your n8n webhook URL
const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    // Call n8n webhook
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message }),
    });

    const data = await response.json();
    console.log("n8n response:", JSON.stringify(data[0]));
    res.json({ reply: data[0].output || "Done!" });
  } catch (error) {
    console.error("n8n error:", error);
    res.json({ reply: "Something went wrong." });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
