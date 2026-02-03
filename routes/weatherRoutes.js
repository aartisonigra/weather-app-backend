const express = require("express");
const pool = require("../db.js"); // DB connection
const { Parser } = require("json2csv");
const xmljs = require("xml-js");
const PDFDocument = require("pdfkit");

const router = express.Router();

/* ==============================
   CREATE - Add new weather entry
============================== */
router.post("/", async (req, res) => {
  try {
    let { location, startDate, endDate, temperature } = req.body;

    if (!location || !startDate || !endDate || temperature === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    location = location.trim();
    const start_date = new Date(startDate);
    const end_date = new Date(endDate);

    if (isNaN(start_date) || isNaN(end_date)) {
      return res.status(400).json({ error: "Invalid date format" });
    }
    if (start_date > end_date) {
      return res.status(400).json({ error: "Start date must be before end date" });
    }

    const temp = Number(temperature);
    if (isNaN(temp)) {
      return res.status(400).json({ error: "Temperature must be a number" });
    }

    const result = await pool.query(
      `INSERT INTO weather_requests (location, start_date, end_date, temperature)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [
        location,
        start_date.toISOString().split("T")[0],
        end_date.toISOString().split("T")[0],
        temp
      ]
    );

    res.status(201).json({
      message: "Weather data added successfully",
      data: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ==============================
   READ - Get all weather entries
============================== */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM weather_requests ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ==============================
   UPDATE - Update weather entry
============================== */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let { location, startDate, endDate, temperature } = req.body;

    if (!location || !startDate || !endDate || temperature === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    location = location.trim();
    const start_date = new Date(startDate);
    const end_date = new Date(endDate);

    if (start_date > end_date) {
      return res.status(400).json({ error: "Invalid date range" });
    }

    const temp = Number(temperature);
    if (isNaN(temp)) {
      return res.status(400).json({ error: "Temperature must be numeric" });
    }

    const result = await pool.query(
      `UPDATE weather_requests SET location=$1, start_date=$2, end_date=$3, temperature=$4
       WHERE id=$5 RETURNING *`,
      [
        location,
        start_date.toISOString().split("T")[0],
        end_date.toISOString().split("T")[0],
        temp,
        id
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Entry not found" });
    }

    res.json({
      message: "Updated successfully",
      data: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ==============================
   DELETE - Remove weather entry
============================== */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM weather_requests WHERE id=$1 RETURNING *", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Entry not found" });
    }

    res.status(204).send(); // No Content
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ==============================
   🔥 API - YouTube Search
============================== */
router.get("/youtube/:location", (req, res) => {
  const { location } = req.params;
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(location + " travel")}`;
  res.json({ location, youtube_search: youtubeSearchUrl });
});

/* ==============================
   🔥 API - Google Maps
============================== */
router.get("/map/:location", (req, res) => {
  const { location } = req.params;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
  res.json({ location, google_maps: mapUrl });
});

/* ==============================
   🔥 API - Explore (YouTube + Google Maps)
============================== */
router.get("/explore/:location", (req, res) => {
  const { location } = req.params;

  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(location + " travel")}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  res.json({
    location,
    youtube_search: youtubeSearchUrl,
    google_maps: mapUrl
  });
});

/* ==============================
   🔥 API - Export Weather Data
============================== */
router.get("/export", async (req, res) => {
  try {
    const format = (req.query.format || "json").toLowerCase();
    const result = await pool.query("SELECT * FROM weather_requests ORDER BY id DESC");
    const data = result.rows;

    switch (format) {
      case "json":
        res.setHeader("Content-Type", "application/json");
        return res.send(JSON.stringify(data, null, 2));

      case "csv":
        const csv = new Parser().parse(data);
        res.setHeader("Content-Type", "text/csv");
        res.setHeader("Content-Disposition", "attachment; filename=weather.csv");
        return res.send(csv);

      case "xml":
        const xml = xmljs.js2xml({ weather: { entry: data } }, { compact: true, spaces: 2 });
        res.setHeader("Content-Type", "application/xml");
        return res.send(xml);

      case "pdf":
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=weather.pdf");
        const doc = new PDFDocument();
        doc.pipe(res);
        doc.fontSize(20).text("Weather Data", { underline: true });
        data.forEach(item => {
          doc.moveDown().fontSize(12).text(`ID: ${item.id}`);
          doc.text(`Location: ${item.location}`);
          doc.text(`Start Date: ${item.start_date}`);
          doc.text(`End Date: ${item.end_date}`);
          doc.text(`Temperature: ${item.temperature}`);
          doc.moveDown();
        });
        doc.end();
        break;

      case "md":
        let md = "# Weather Data\n\n";
        data.forEach(item => {
          md += `## ID: ${item.id}\n`;
          md += `- Location: ${item.location}\n`;
          md += `- Start Date: ${item.start_date}\n`;
          md += `- End Date: ${item.end_date}\n`;
          md += `- Temperature: ${item.temperature}\n\n`;
        });
        res.setHeader("Content-Type", "text/markdown");
        return res.send(md);

      default:
        return res.status(400).json({ error: "Invalid format. Use json, csv, xml, pdf, or md." });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
