const express = require("express");
const app = express();
app.use(express.json());

let commandQueue = [];

// รับจาก Tikfinity
app.post("/webhook", (req, res) => {
  const { command, user } = req.body;
  if (command) {
    commandQueue.push({ command, user });
    console.log(`[TikTok] ${user} ส่งคำสั่ง: ${command}`);
    res.status(200).send("OK");
  } else {
    res.status(400).send("No Command");
  }
});

// ส่งให้ Roblox
app.get("/get-commands", (req, res) => {
  res.json(commandQueue);
  commandQueue = []; 
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
