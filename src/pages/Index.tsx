import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { RecommendedCarousel } from "@/components/RecommendedCarousel";
import { PodcastCard } from "@/components/PodcastCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { usePreviews } from "@/hooks/useShows";
import { GENRE_MAP } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

export default function Index() {
  const { data: podcasts, isLoading } = usePreviews();
  const [genreFilter, setGenreFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  const filteredAndSorted = useMemo(() => {
    if (!podcasts) return [];

    let filtered = podcasts;

    // Filter by genre
    if (genreFilter !== "all") {
      const genreId = parseInt(genreFilter);
      filtered = podcasts.filter((podcast) => podcast.genres.includes(genreId));
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.updated).getTime() - new Date(a.updated).getTime();
        case "a-z":
          return a.title.localeCompare(b.title);
        case "z-a":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return sorted;
  }, [podcasts, genreFilter, sortBy]);

  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return "today";
    if (diffInDays === 1) return "1 day ago";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 14) return "1 week ago";
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    if (diffInDays < 60) return "1 month ago";
    return `${Math.floor(diffInDays / 30)} months ago`;
  };

  return (
    <div className="min-h-screen pb-32">
      <Header />

      <main className="container px-4 py-8">
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <span className="text-sm font-medium">Filter by:</span>
          <Select value={genreFilter} onValueChange={setGenreFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genres</SelectItem>
              {Object.entries(GENRE_MAP).map(([id, name]) => (
                <SelectItem key={id} value={id}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Recently Updated</SelectItem>
              <SelectItem value="a-z">A-Z</SelectItem>
              <SelectItem value="z-a">Z-A</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSorted.map((podcast) => (
              <PodcastCard
                key={podcast.id}
                id={podcast.id}
                title={podcast.title}
                image={podcast.image}
                seasons={podcast.seasons}
                genres={podcast.genres.map((id) => GENRE_MAP[id] || `Genre ${id}`)}
                updated={getRelativeTime(podcast.updated)}
              />
            ))}
          </div>
        )}

        {!isLoading && filteredAndSorted.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No podcasts found matching your filters.</p>
          </div>
        )}
      </main>
    </div>
  );
}

