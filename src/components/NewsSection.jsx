import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Bookmark } from "lucide-react";
import { Skeleton } from "./ui/Skeleton";
import { useNews } from "../hooks/useNews";

export function NewsSection({ items, setItems }) {
  const { newsData, isLoading } = useNews();

  const [savedItems, setSavedItems] = useState({});

  useEffect(() => {
    setSavedItems(
      items.reduce((acc, item) => {
        acc[item.title] = true;
        return acc;
      }, {}),
    );
  }, [items]);

  // Load data when section comes into view

  const handleSaveToFavorites = (article) => {
    const newSavedState = !savedItems[article.title];

    // Update saved state
    setSavedItems((prev) => ({
      ...prev,
      [article.title]: newSavedState,
    }));
    setItems((prevItems) => {
      if (newSavedState) {
        return [
          ...prevItems,
          {
            link: article.url,
            title: article.title,
            date: new Date(article.publishedAt).toLocaleDateString("en-CA"),
            img: article.urlToImage,
            type: "News",
          },
        ];
      } else {
        return prevItems.filter((item) => item.title !== article.title);
      }
    });
  };

  return (
    <section id="news" className="scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">NASA News</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? // Loading skeleton
            Array(6)
              .fill(0)
              .map((_, index) => (
                <Card key={`skeleton-${index}`} className="p-1">
                  <Skeleton className="h-60 w-full" />
                  <CardContent className="space-y-3 p-2">
                    <div className="my-2 flex items-center justify-between">
                      <Skeleton className="h-5 w-16 rounded-full" />
                      <Skeleton className="h-7 w-20" />
                    </div>
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-full max-lg:hidden" />
                    <Skeleton className="h-5 w-3/4 max-md:hidden" />
                    <Skeleton className="h-4 w-32" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full max-md:h-3" />
                      <Skeleton className="h-4 w-full max-lg:hidden max-md:h-3" />
                      <Skeleton className="h-4 w-full max-md:h-3" />
                      <Skeleton className="h-4 w-2/3 max-md:h-3" />
                    </div>
                  </CardContent>
                </Card>
              ))
          : newsData?.map((article) => (
              <Card
                key={article.title}
                className="group relative p-1 transition-all duration-[400ms] hover:scale-105 hover:shadow-lg"
              >
                <img
                  src={article.urlToImage || "/placeholder.svg"}
                  alt={article.title}
                  className="h-[250px] w-full rounded-md object-cover"
                />
                <CardContent className="px-2">
                  <div className="my-2 flex items-start justify-between gap-4">
                    <div className="flex flex-wrap gap-1">
                      {article?.categories?.length > 0 ? (
                        <>
                          <Badge variant="outline" className="break-all">
                            {article.categories[0]}
                          </Badge>
                          <Badge variant="outline">Nasa.gov</Badge>
                        </>
                      ) : (
                        <Badge className="break-all" variant="outline">
                          {article.source?.name ?? <span>Nasa.gov</span>}
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant={
                        savedItems[article.title] ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => handleSaveToFavorites(article)}
                      className={
                        savedItems[article.title] &&
                        "bg-primary text-primary-foreground"
                      }
                    >
                      <Bookmark
                        className={`mr-2 h-4 w-4 ${savedItems[article.title] && "fill-current"}`}
                      />
                      {savedItems[article.title] ? "Saved" : "Save"}
                    </Button>
                  </div>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer text-lg font-bold duration-300 hover:text-primary"
                  >
                    {article.title}
                  </a>
                  <p className="mb-2 text-sm text-muted-foreground">
                    Published:{" "}
                    {new Date(article.publishedAt).toLocaleDateString("en-GB", {
                      weekday: "short",
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-sm">{article.description}</p>

                  {/* Neon glow effect at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-[.3rem] rounded-b-lg bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 shadow-[0px_2px_10px_hsl(var(--primary)/0.1)] duration-500 group-hover:opacity-100"></div>
                </CardContent>
              </Card>
            ))}
      </div>
    </section>
  );
}
