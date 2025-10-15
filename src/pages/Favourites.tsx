import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Heart } from "lucide-react";
import { useFavourites } from "@/hooks/useFavourites";
import { useAudioPlayer } from "@/contexts/AudioPlayerContext";

export default function Favourites() {
  const { favourites, toggleFavourite } = useFavourites();
  const { playEpisode } = useAudioPlayer();
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "a-z" | "z-a">("newest");
  const [filterShow, setFilterShow] = useState<string>("all");

  const shows = useMemo(() => {
    return Array.from(new Set(favourites.map((fav) => fav.podcastTitle)));
  }, [favourites]);

  const sortedAndFiltered = useMemo(() => {
    let filtered = favourites;

    if (filterShow !== "all") {
      filtered = favourites.filter((fav) => fav.podcastTitle === filterShow);
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
        case "oldest":
          return new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime();
        case "a-z":
          return a.episodeTitle.localeCompare(b.episodeTitle);
        case "z-a":
          return b.episodeTitle.localeCompare(a.episodeTitle);
        default:
          return 0;
      }
    });

    return sorted;
  }, [favourites, sortBy, filterShow]);

  const groupedByShow = useMemo(() => {
    const grouped = new Map<string, typeof sortedAndFiltered>();
    sortedAndFiltered.forEach((fav) => {
      const existing = grouped.get(fav.podcastTitle) || [];
      grouped.set(fav.podcastTitle, [...existing, fav]);
    });
    return grouped;
  }, [sortedAndFiltered]);

  const handlePlay = (episode: any) => {
    playEpisode({
      id: episode.id,
      title: episode.episodeTitle,
      podcastTitle: episode.podcastTitle,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      coverUrl: episode.coverUrl,
      duration: 3600,
    });
  };

  return (
    <div className="min-h-screen pb-32">
      <Header />

      <div className="container px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Favourite Episodes</h1>
          <p className="text-muted-foreground">Your saved episodes from all shows</p>
        </div>

        <div className="flex gap-4 mb-8">
          <div>
            <label className="text-sm font-medium mb-2 block">Sort by:</label>
            <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest Added</SelectItem>
                <SelectItem value="oldest">Oldest Added</SelectItem>
                <SelectItem value="a-z">A-Z</SelectItem>
                <SelectItem value="z-a">Z-A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Filter:</label>
            <Select value={filterShow} onValueChange={setFilterShow}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Shows</SelectItem>
                {shows.map((show) => (
                  <SelectItem key={show} value={show}>
                    {show}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {favourites.length === 0 ? (
          <Card className="p-12 text-center">
            <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No favourites yet</h3>
            <p className="text-muted-foreground">
              Start adding episodes to your favourites to see them here
            </p>
          </Card>
        ) : (
          <div className="space-y-8">
            {Array.from(groupedByShow.entries()).map(([showTitle, episodes]) => (
              <div key={showTitle}>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  🎧 {showTitle}
                  <span className="text-sm text-muted-foreground font-normal">
                    ({episodes.length} episode{episodes.length !== 1 ? "s" : ""})
                  </span>
                </h2>

                <div className="space-y-4">
                  {episodes.map((episode) => (
                    <Card key={episode.id} className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-lg bg-muted flex-shrink-0 flex items-center justify-center text-sm text-muted-foreground">
                          {episode.coverUrl || "Cover"}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold mb-1">{episode.episodeTitle}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <span>Season {episode.season}</span>
                            <span>•</span>
                            <span>Episode {episode.episode}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                            {episode.description}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Added on {new Date(episode.addedAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleFavourite(episode)}
                          >
                            <Heart className="h-5 w-5 fill-primary text-primary" />
                          </Button>
                          <Button onClick={() => handlePlay(episode)}>
                            <Play className="h-4 w-4 mr-2" />
                            Play
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
