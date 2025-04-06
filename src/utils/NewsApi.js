import axios from "axios";
const News_API_URL = "https://newsapi.org/v2/everything?q=nasa";
const News_API_KEY = "d4196a2f3a6d43039d59e3823df19354";
const isLocalhost = import.meta.env.DEV; // Vite automatically sets this for dev mode
export async function getNews(
  sortBy = "publishedAt",
  pageSize = 10,
  language = "en",
) {
  const News_API_FULL_URL = isLocalhost
    ? `${News_API_URL}&sortBy=${sortBy}&pageSize=${pageSize}&language=${language}&apiKey=${News_API_KEY}`
    : "/news";
  return axios
    .get(News_API_FULL_URL)
    .then((response) =>
      response.data.articles
        .filter((article) => article.urlToImage)
        .slice(0, 3),
    )
    .catch((err) => {
      throw err;
    });
}
