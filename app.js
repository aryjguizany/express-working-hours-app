const express = require("express");
const path = require("path");
const app = express();
const PORT = 5000;

// Static files (CSS, images…)
app.use(express.static(path.join(__dirname, "public")));

// ✅ Working Hours Middleware
app.use((req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // Monday = 1, Friday = 5
  const hour = date.getHours(); // 24h format

  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.sendFile(path.join(__dirname, "views", "closed.html"));
  }
});

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
