const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/contact", (req, res) => {
  res.json({
    success: true,
    message: "Contact form received",
    data: req.body,
  });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
