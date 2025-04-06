import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Bookmark } from "lucide-react";
import { Skeleton } from "./ui/Skeleton";
import { useApod } from "../hooks/useApod";

export function ApodSection({ items, setItems }) {
  const { hdurl, title, date, explanation, isLoading } = useApod();

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setIsSaved(items.some((item) => item.title === title));
  }, [items, title]);
  const handleSave = () => {
    setIsSaved(!isSaved);
    setItems((prevItems) => {
      if (isSaved) {
        return prevItems.filter((item) => item.title !== title);
      } else {
        return [...prevItems, { title, date, img: hdurl, type: "APOD" }];
      }
    });
  };

  return (
    <section id="apod" className="scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">Astronomy Picture of the Day</h2>
      <Card>
        <CardContent className="px-3">
          {isLoading ? (
            <>
              <Skeleton className="mt-3 h-[400px] rounded-lg" />
              <div className="mt-4 flex justify-between">
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-5 w-1/5" />
                </div>
                <Skeleton className="h-9 w-36" />
              </div>
              <div className="mt-4 space-y-2">
                <Skeleton className="h-[0.9rem] w-full" />
                <Skeleton className="h-[0.9rem] w-full" />
                <Skeleton className="h-[0.9rem] w-3/4" />
              </div>
            </>
          ) : (
            <>
              <img
                src={hdurl || "/placeholder.svg"}
                alt={title}
                className="mt-3 h-[400px] w-full rounded-lg object-cover"
              />
              <div className="mt-4 flex justify-between">
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{date}</p>
                </div>
                <Button
                  variant={isSaved ? "default" : "outline"}
                  size="sm"
                  onClick={handleSave}
                  className="duration-300"
                >
                  <Bookmark
                    className={`mr-2 h-4 w-4 ${isSaved && "fill-current"}`}
                  />
                  {isSaved ? "Saved" : "Save to Favorites"}
                </Button>
              </div>
              <p className="mt-4 text-sm">{explanation}</p>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
