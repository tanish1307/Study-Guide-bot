// index.js
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Health check
app.get("/", (req, res) => res.send("OK"));

// Twilio webhook endpoint
app.post("/webhook", (req, res) => {
  const incomingMsg = (req.body.Body || "").trim();
  const from = req.body.From || "";
  console.log(`Message from ${from}: ${incomingMsg}`);

  // Reply back using TwiML (Twilio expects XML)
  const reply = `Hello! You said: ${incomingMsg}`;
  res.type("text/xml");
  res.send(`<Response><Message>${reply}</Message></Response>`);
});

// Use PORT from environment (Render sets this)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
