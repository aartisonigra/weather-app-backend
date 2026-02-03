// server.js
const express = require("express");
const cors = require("cors");
const weatherRoutes = require("./routes/weatherRoutes.js");

const app = express();
app.use(cors());
app.use(express.json()); // Body parser

// Root route
app.get("/", (req, res) => {
  res.send("Weather API is running! Use /weather endpoint for CRUD operations.");
});

// Weather CRUD routes
app.use("/weather", weatherRoutes);

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
