import axios from "axios";

export default async function handler(req, res) {
  try {
    const response = await axios.get("https://www.nasa.gov/rss/dyn/breaking_news.rss");
    res.setHeader("Access-Control-Allow-Origin", "*"); // Allow frontend to fetch
    res.status(200).send(response.data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching RSS feed" });
  }
}
