import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { usePreviews } from "@/hooks/useShows";
import { GENRE_MAP } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

export function RecommendedCarousel() {
  const { data: shows, isLoading } = usePreviews();
  const [scrollPosition, setScrollPosition] = useState(0);

  const recommendedShows = shows?.slice(0, 8) || [];

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("carousel-container");
    if (!container) return;

    const scrollAmount = 300;
    const newPosition =
      direction === "left"
        ? Math.max(0, scrollPosition - scrollAmount)
        : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount);

    container.scrollTo({ left: newPosition, behavior: "smooth" });
    setScrollPosition(newPosition);
  };

  if (isLoading) {
    return (
      <div className="relative mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Recommended Shows</h2>
        </div>
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <Skeleton className="aspect-square w-full mb-3" />
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="relative mb-12" aria-labelledby="recommended-heading">
      <div className="flex items-center justify-between mb-6">
        <h2 id="recommended-heading" className="text-2xl font-bold">
          Recommended Shows
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            disabled={scrollPosition === 0}
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => scroll("right")} aria-label="Scroll right">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        id="carousel-container"
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {recommendedShows.map((show) => (
          <Link key={show.id} to={`/show/${show.id}`} className="flex-shrink-0 w-48 group">
            <div className="aspect-square bg-muted rounded-lg mb-3 overflow-hidden transition-transform group-hover:scale-105">
              {show.image ? (
                <img src={show.image} alt={show.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
                  Podcast Cover
                </div>
              )}
            </div>
            <h3 className="font-semibold mb-2 truncate">{show.title}</h3>
            <div className="flex flex-wrap gap-1">
              {show.genres.slice(0, 2).map((genreId) => (
                <Badge key={genreId} variant="secondary" className="text-xs">
                  {GENRE_MAP[genreId] || `Genre ${genreId}`}
                </Badge>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
