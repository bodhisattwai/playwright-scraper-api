import express from "express";
import scrape from "./scrape.js";

const app = express();

app.get("/scrape", async (req, res) => {
  try {
    const url = req.query.url;
    const wait = Number(req.query.wait) || 8;
    const scroll = Number(req.query.scroll) || 3000;

    if (!url) return res.status(400).json({ error: "Missing URL" });

    const result = await scrape(url, wait, scroll);
    res.json({ html: result });
  } catch (err) {
    res.status(500).json({ error: err.toString() });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Stealth Scraper API running on port ${PORT}`));
