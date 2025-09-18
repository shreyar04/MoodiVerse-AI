// src/components/Recommendations.tsx
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Recommendation {
  title: string;
  url: string;
}

interface RecommendationsProps {
  comedy: Recommendation;
  music: Recommendation;
  onRestart?: () => void;
}

const getYouTubeId = (url: string) => {
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === "youtu.be") {
      return urlObj.pathname.slice(1);
    }
    if (urlObj.hostname.includes("youtube.com")) {
      return urlObj.searchParams.get("v");
    }
  } catch {
    return null;
  }
  return null;
};

export const Recommendations: React.FC<RecommendationsProps> = ({ comedy, music, onRestart }) => {
  return (
    <Card className="card-glow">
      <CardHeader>
        <CardTitle className="text-2xl text-center gradient-text">Recommended Content</CardTitle>
        <p className="text-center text-muted-foreground">
          Here are some curated recommendations to help you feel better
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Comedy Recommendation */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">😄 Stand-up Comedy</h3>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${getYouTubeId(comedy.url)}`}
                title={comedy.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              ></iframe>
            </div>
            <p className="text-sm text-muted-foreground">{comedy.title}</p>
          </div>

          {/* Music Recommendation */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">🎵 Relaxing Music</h3>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${getYouTubeId(music.url)}`}
                title={music.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              ></iframe>
            </div>
            <p className="text-sm text-muted-foreground">{music.title}</p>
          </div>
        </div>

        <div className="mt-8 text-center space-y-4">
          <p className="text-muted-foreground">Want to try some games too?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" onClick={() => (window.location.href = "/games")}>
              Play Games
            </Button>
            {onRestart && (
              <Button variant="outline" onClick={onRestart}>
                Take Quiz Again
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
