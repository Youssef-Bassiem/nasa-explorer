import { useRef } from "react";
import { Card, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton } from "./ui/Skeleton";
import { useMarsRover } from "../hooks/useMarsRover";

export function MarsRoverSection() {
  const { marsRoverData, isLoading } = useMarsRover();

  const scrollContainerRef = useRef(null);

  // Load data when section comes into view

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 320; // Approximate card width + gap

      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  // Create skeleton cards for loading state
  const skeletonCards = Array(4)
    .fill(0)
    .map((_, index) => (
      <Card key={`skeleton-${index}`} className="min-w-[280px] flex-shrink-0">
        <CardContent className="space-y-3 p-4">
          <Skeleton className="h-[200px] rounded-lg" />
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-4 w-24" />
        </CardContent>
      </Card>
    ));

  return (
    <section id="mars" className="scroll-mt-20">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Mars Rover Photos</h2>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            disabled={isLoading}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            disabled={isLoading}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex space-x-4 overflow-x-hidden">{skeletonCards}</div>
      ) : (
        <div
          ref={scrollContainerRef}
          className="scrollbar-hide flex snap-x snap-mandatory space-x-4 overflow-x-auto pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {marsRoverData.map((photo) => (
            <Card
              key={photo.id}
              className="group relative min-w-[280px] snap-start transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <CardContent className="p-4">
                <img
                  src={photo.img_src || "/placeholder.svg"}
                  alt={`Mars Rover ${photo.rover.name}`}
                  className="h-[200px] w-full rounded-lg object-cover"
                />
                <h3 className="mt-3 text-lg font-bold">
                  {photo.rover.name} Rover
                </h3>
                <p className="text-sm text-muted-foreground">
                  Taken on: {photo.earth_date}
                </p>
                <p className="text-sm">Camera: {photo.camera.name}</p>

                {/* Neon glow effect at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-[.3rem] rounded-b-lg bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 shadow-[0px_2px_10px_hsl(var(--primary)/0.1)] duration-500 group-hover:opacity-100"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
