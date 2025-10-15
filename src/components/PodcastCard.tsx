import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface PodcastCardProps {
  id: string;
  title: string;
  image: string;
  seasons: number;
  genres: string[];
  updated: string;
  isFavourite?: boolean;
  onToggleFavourite?: () => void;
}

export function PodcastCard({
  id,
  title,
  image,
  seasons,
  genres,
  updated,
  isFavourite,
  onToggleFavourite,
}: PodcastCardProps) {
  return (
    <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
      <Link to={`/show/${id}`} className="block">
        <div className="aspect-square bg-muted relative overflow-hidden">
          {image ? (
            <img src={image} alt={title} className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
              Podcast Cover
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold mb-2 line-clamp-1">{title}</h3>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
            <span>📁</span>
            <span>{seasons} seasons</span>
          </div>
          <div className="flex flex-wrap gap-1 mb-2">
            {genres.slice(0, 2).map((genre) => (
              <Badge key={genre} variant="secondary" className="text-xs">
                {genre}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Updated {updated}</p>
        </div>
      </Link>
      {onToggleFavourite && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.preventDefault();
            onToggleFavourite();
          }}
        >
          <Heart className={`h-4 w-4 ${isFavourite ? "fill-primary text-primary" : ""}`} />
        </Button>
      )}
    </Card>
  );
}
