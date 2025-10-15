const API_BASE = "https://podcast-api.netlify.app";

export interface Preview {
  id: string;
  title: string;
  description: string;
  seasons: number;
  image: string;
  genres: number[];
  updated: string;
}

export interface Genre {
  id: number;
  title: string;
  description: string;
  shows: string[];
}

export interface Episode {
  title: string;
  description: string;
  episode: number;
  file: string;
}

export interface Season {
  season: number;
  title: string;
  image: string;
  episodes: Episode[];
}

export interface Show {
  id: string;
  title: string;
  description: string;
  seasons: Season[];
  image: string;
  genres: number[];
  updated: string;
}

export async function fetchPreviews(): Promise<Preview[]> {
  const response = await fetch(API_BASE);
  if (!response.ok) throw new Error("Failed to fetch previews");
  return response.json();
}

export async function fetchGenre(id: number): Promise<Genre> {
  const response = await fetch(`${API_BASE}/genre/${id}`);
  if (!response.ok) throw new Error(`Failed to fetch genre ${id}`);
  return response.json();
}

export async function fetchShow(id: string): Promise<Show> {
  const response = await fetch(`${API_BASE}/id/${id}`);
  if (!response.ok) throw new Error(`Failed to fetch show ${id}`);
  return response.json();
}

// Genre mapping for display
export const GENRE_MAP: Record<number, string> = {
  1: "Personal Growth",
  2: "Investigative Journalism",
  3: "History",
  4: "Comedy",
  5: "Entertainment",
  6: "Business",
  7: "Fiction",
  8: "News",
  9: "True Crime",
};
