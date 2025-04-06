import { useQueries } from "@tanstack/react-query";
import { getNews } from "../utils/NewsApi";
import { getNewsRss } from "../utils/NewsRssApi";

export function useNews() {
  const res = useQueries({
    queries: [
      {
        queryKey: ["news"],
        queryFn: () => getNews(),
      },
      {
        queryKey: ["newsRss"],
        queryFn: () => getNewsRss(),
      },
    ],
  });
  return {
    newsData: [...(res[0].data || []), ...(res[1].data || [])],

    isLoading: res[0].isLoading || res[1].isLoading,
  };
}
