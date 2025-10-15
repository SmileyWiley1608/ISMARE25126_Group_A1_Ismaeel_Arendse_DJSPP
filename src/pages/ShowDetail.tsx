import { useState } from "react";
import { useParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Heart } from "lucide-react";
import { useAudioPlayer } from "@/contexts/AudioPlayerContext";
import { useFavourites } from "@/hooks/useFavourites";
import { useShow } from "@/hooks/useShows";
import { GENRE_MAP } from "@/lib/api";

export default function ShowDetail() {
  const { id } = useParams();
  const { data: show, isLoading, isError } = useShow(id || "");
  const [selectedSeason, setSelectedSeason] = useState("1");
  const { playEpisode } = useAudioPlayer();
  const { toggleFavourite, isFavourite } = useFavourites();

  // Defensive: find season only if show exists and has seasons
  const currentSeasonData = show?.seasons?.find((s) => s.season === parseInt(selectedSeason));

  const handlePlayEpisode = (episode: any, seasonNumber: number, episodeNumber: number) => {
    if (!show) return;
    playEpisode({
      id: `${show.id}-s${seasonNumber}-e${episodeNumber}`,
      title: episode.title,
      podcastTitle: show.title,
      audioUrl: episode.file,
      coverUrl: currentSeasonData?.image || show.image,
      duration: 0,
    });
  };

  const handleToggleFavourite = (episode: any, seasonNumber: number, episodeNumber: number) => {
    if (!show) return;
    toggleFavourite({
      id: `${show.id}-s${seasonNumber}-e${episodeNumber}`,
      episodeTitle: episode.title,
      podcastTitle: show.title,
      season: seasonNumber,
      episode: episodeNumber,
      description: episode.description,
      coverUrl: currentSeasonData?.image || show.image,
      addedAt: new Date().toISOString(),
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pb-32">
        <Header />
        <div className="container px-4 py-8">
          <div className="grid md:grid-cols-[300px_1fr] gap-8 mb-12">
            <Skeleton className="aspect-square w-full" />
            <div className="space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
              </div>
              <Skeleton className="h-20 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen pb-32">
        <Header />
        <div className="container px-4 py-8">
          <p className="text-center text-muted-foreground">There was an error loading this show.</p>
        </div>
      </div>
    );
  }

  if (!show) {
    return (
      <div className="min-h-screen pb-32">
        <Header />
        <div className="container px-4 py-8">
          <p className="text-center text-muted-foreground">Show not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32">
      <Header />

      <main className="container px-4 py-8">
        <div className="grid md:grid-cols-[300px_1fr] gap-8 mb-12">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            {show.image ? (
              <img src={show.image} alt={show.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                Podcast Cover
              </div>
            )}
          </div>

          <div>
            <h1 className="text-4xl font-bold mb-4">{show.title}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              {show.genres?.map((genreId) => (
                <Badge key={genreId} variant="secondary">
                  {GENRE_MAP[genreId] || `Genre ${genreId}`}
                </Badge>
              ))}
            </div>
            <p className="text-muted-foreground mb-6">{show.description}</p>
            <p className="text-sm text-muted-foreground">
              {show.seasons?.length || 0} season{show.seasons?.length !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>

        {show.seasons?.length ? (
          <>
            <div className="mb-6">
              <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select season" />
                </SelectTrigger>
                <SelectContent>
                  {show.seasons.map((season) => (
                    <SelectItem key={season.season} value={season.season.toString()}>
                      Season {season.season}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {currentSeasonData?.episodes?.length ? (
              <div className="space-y-4">
                {currentSeasonData.episodes.map((episode, index) => {
                  const episodeId = `${show.id}-s${currentSeasonData.season}-e${episode.episode}`;
                  return (
                    <Card key={index} className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                          {currentSeasonData.image ? (
                            <img
                              src={currentSeasonData.image}
                              alt={`Season ${currentSeasonData.season}`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
                              Cover
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold mb-1">{episode.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {episode.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>Season {currentSeasonData.season}</span>
                            <span>•</span>
                            <span>Episode {episode.episode}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleFavourite(episode, currentSeasonData.season, episode.episode)}
                          >
                            <Heart
                              className={`h-5 w-5 ${isFavourite(episodeId) ? "fill-primary text-primary" : ""}`}
                            />
                          </Button>
                          <Button
                            onClick={() => handlePlayEpisode(episode, currentSeasonData.season, episode.episode)}
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Play
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-6">
                No episodes available for this season.
              </p>
            )}
          </>
        ) : (
          <p className="text-muted-foreground text-center py-6">
            No seasons available for this show.
          </p>
        )}
      </main>
    </div>
  );
}
