import axios from "axios";
import * as cheerio from "cheerio";

const News_RSS_API_URL = import.meta.env.VITE_News_RSS_API_URL;
export async function getNewsRss() {
  return axios
    .get(News_RSS_API_URL)
    .then((response) => {
      // ✅ Use DOMParser to convert XML to a JavaScript object
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(response.data, "text/xml");

      // Get all <item> elements
      const items = xmlDoc.querySelectorAll("item");

      // ✅ Convert items to a readable format
      const newsItems = Array.from(items).map((item) => {
        const title = item.querySelector("title")?.textContent || "No title";
        const link = item.querySelector("link")?.textContent || "#";
        const date = item.querySelector("pubDate")?.textContent || "No date";
        const categories = Array.from(item.querySelectorAll("category")).map(
          (cat) => cat.textContent,
        );

        // Parse the description
        let description =
          item.querySelector("description")?.textContent || "No description";
        description = cheerio
          .load(description)
          .text()
          .replace(/\s*\[?(?:&#8230;|\u2026)\]?\s*/g, "...");

        // ✅ Extract content using `getElementsByTagName`
        const contentHtml =
          item.getElementsByTagName("content:encoded")[0]?.textContent || "";
        const content = cheerio.load(contentHtml);

        // ✅ Get the first <img> element's src attribute
        const imgSrc =
          content("img").first().attr("src") || "No image available";

        return {
          title,
          url: link,
          publishedAt: date,
          categories,
          description,
          urlToImage: imgSrc,
        };
      });

      return newsItems.slice(0, 3);
    })
    .catch((error) => {
      console.error("Error fetching NASA news:", error);
      throw error;
    });
}
