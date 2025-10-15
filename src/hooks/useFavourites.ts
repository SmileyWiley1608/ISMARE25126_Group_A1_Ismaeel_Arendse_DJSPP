import { useState, useEffect } from "react";

export interface FavouriteEpisode {
  id: string;
  episodeTitle: string;
  podcastTitle: string;
  season: number;
  episode: number;
  description: string;
  coverUrl: string;
  addedAt: string;
}

export function useFavourites() {
  const [favourites, setFavourites] = useState<FavouriteEpisode[]>(() => {
    const stored = localStorage.getItem("podcast-favourites");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("podcast-favourites", JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (episode: FavouriteEpisode) => {
    setFavourites((prev) => {
      const exists = prev.find((fav) => fav.id === episode.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== episode.id);
      }
      return [...prev, { ...episode, addedAt: new Date().toISOString() }];
    });
  };

  const isFavourite = (episodeId: string) => {
    return favourites.some((fav) => fav.id === episodeId);
  };

  return { favourites, toggleFavourite, isFavourite };
}
