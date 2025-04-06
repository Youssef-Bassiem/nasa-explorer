import axios from "axios";

export default async function handler(req, res) {
  try {
    const response = await axios.get(
      "https://newsapi.org/v2/everything?q=nasa&sortBy=publishedAt&pageSize=10&language=en&apiKey=930ed70cc6444fb480e374c454e93219",
    );
    res.setHeader("Access-Control-Allow-Origin", "*"); // Allow frontend to fetch
    res.status(200).send(response.data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching RSS feed" });
  }
}
