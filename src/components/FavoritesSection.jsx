import { useRef, useState, useEffect } from "react";
import { Card, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { Skeleton } from "./ui/Skeleton";

export function FavoritesSection({ items, setItems }) {
  const scrollContainerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading favorites from storage
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1700);

    return () => clearTimeout(timer);
  }, []);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 240; // Approximate card width + gap

      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const handleRemove = (title) => {
    // Update state to remove the item
    setItems(items.filter((item) => item.title !== title));
  };

  // Create skeleton cards for loading state
  const skeletonCards = Array(4)
    .fill(0)
    .map((_, index) => (
      <Card key={`skeleton-${index}`} className="min-w-[220px]">
        <CardContent className="space-y-2 p-4">
          <Skeleton className="h-[150px] rounded-lg" />
          <Skeleton className="h-5 w-3/4" />
          <div className="flex justify-between">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-20" />
          </div>
        </CardContent>
      </Card>
    ));

  return (
    <section id="favorites" className="scroll-mt-20">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Favorites</h2>
        {!isLoading && items.length > 0 && (
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {skeletonCards}
        </div>
      ) : items.length > 0 ? (
        <div
          ref={scrollContainerRef}
          className="scrollbar-hide flex snap-x snap-mandatory space-x-4 overflow-x-auto pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item) => (
            <Card key={item.title} className="min-w-[220px] flex-1 snap-start">
              <CardContent className="p-4">
                <div className="relative">
                  <img
                    src={item.img || "/placeholder.svg"}
                    alt={item.title}
                    className="h-[150px] w-full rounded-lg object-cover"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute right-2 top-2 h-7 w-7 opacity-90 transition-opacity hover:opacity-100"
                    onClick={() => handleRemove(item.title)}
                    aria-label={`Remove ${item.title} from favorites`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <a
                  href={item.link}
                  className={item.link && "cursor-pointer"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="mt-2 truncate font-medium">{item.title}</h3>
                </a>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{item.type}</span>
                  <span>{item.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">
              You haven&apos;t saved any favorites yet.
            </p>
            <p className="text-sm">
              Browse the APOD and NASA News sections and click &quot;Save to
              Favorites&quot; to add items here.
            </p>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
