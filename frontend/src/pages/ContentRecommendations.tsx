import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Smile, Music, Shuffle, ExternalLink } from "lucide-react";

const contentData = {
  comedy: [
    { title: "Kevin Hart - Seriously Funny", url: "https://youtu.be/Tqsz6fjvhZM?si=75Md1vthZu97cfqk", description: "Hilarious stand-up that will lift your spirits" },
    { title: "Dave Chappelle - Killin' Them Softly", url: "https://youtu.be/wQA68Oqr1qE?si=kjr6bDYuTK4L0KdU", description: "Classic comedy gold to brighten your day" },
    { title: "Gabriel Iglesias - I'm Not Fat", url: "https://youtu.be/IEfBBYmxtIo?si=JSFQcYn5XgyR7wyv", description: "Feel-good comedy that's perfect for stress relief" },
    { title: "Russell Peters - Comedy Central", url: "https://youtu.be/qkxuFKqJXWY?si=wCllgDQ-dsgzvAGV", description: "Witty observations that will make you laugh" },
    { title: "Trevor Noah - African American", url: "https://youtu.be/havARbP7Fyk?si=0HOTWtCnBZHfjwR4", description: "Smart comedy with heart and humor" },
    { title: "Amy Schumer - Live at the Apollo", url: "https://youtu.be/rBHpA9lXcS0?si=sZy6c0lkJh0fuDE5", description: "Relatable humor that connects and uplifts" }
  ],
  music: [
    { title: "Relaxing Piano Music - Peaceful", url: "https://youtu.be/77ZozI0rw7w?si=wpE4bJ3JKxw0JpxK", description: "Soothing melodies for stress relief and relaxation" },
    { title: "Nature Sounds for Sleep", url: "https://youtu.be/hlWiI4xVXKY?si=8iI3HBk_Xq5LMfbj", description: "Calming nature sounds to help you unwind" }
  ]
};

const ContentRecommendations = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'comedy' | 'music'>('all');
  const [randomSelection, setRandomSelection] = useState<any[]>([]);

  const getRandomContent = () => {
    const allContent = [...contentData.comedy, ...contentData.music];
    const shuffled = allContent.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 4);
    setRandomSelection(selected);
    setSelectedCategory('all');
  };

  const getDisplayContent = () => {
    if (randomSelection.length > 0 && selectedCategory === 'all') {
      return randomSelection;
    }
    
    switch (selectedCategory) {
      case 'comedy':
        return contentData.comedy;
      case 'music':
        return contentData.music;
      default:
        return [...contentData.comedy, ...contentData.music];
    }
  };

  const getYouTubeEmbedId = (url: string) => {
    const match = url.match(/youtu\.be\/([^?]+)/);
    return match ? match[1] : null;
  };

  return (
    <div className="min-h-screen bg-gradient-calm">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold gradient-text mb-4">Content Recommendations</h1>
            <p className="text-muted-foreground text-lg">Curated content to boost your mood and well-being</p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button
              variant={selectedCategory === 'all' ? "default" : "outline"}
              onClick={() => {setSelectedCategory('all'); setRandomSelection([]);}}
              className="flex items-center gap-2"
            >
              All Content
            </Button>
            <Button
              variant={selectedCategory === 'comedy' ? "default" : "outline"}
              onClick={() => {setSelectedCategory('comedy'); setRandomSelection([]);}}
              className="flex items-center gap-2"
            >
              <Smile className="w-4 h-4" />
              Comedy
            </Button>
            <Button
              variant={selectedCategory === 'music' ? "default" : "outline"}
              onClick={() => {setSelectedCategory('music'); setRandomSelection([]);}}
              className="flex items-center gap-2"
            >
              <Music className="w-4 h-4" />
              Relaxing Music
            </Button>
            <Button
              onClick={getRandomContent}
              className="btn-hero flex items-center gap-2"
            >
              <Shuffle className="w-4 h-4" />
              Random Selection
            </Button>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getDisplayContent().map((content, index) => {
              const embedId = getYouTubeEmbedId(content.url);
              const isComedy = contentData.comedy.includes(content);
              
              return (
                <Card key={index} className="card-glow">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      {isComedy ? (
                        <Smile className="w-5 h-5 text-yellow-500" />
                      ) : (
                        <Music className="w-5 h-5 text-blue-500" />
                      )}
                      <span className="text-sm font-medium text-muted-foreground">
                        {isComedy ? 'Comedy' : 'Music'}
                      </span>
                    </div>
                    <CardTitle className="text-lg leading-tight">{content.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {embedId && (
                      <div className="aspect-video">
                        <iframe
                          width="100%"
                          height="100%"
                          src={`https://www.youtube.com/embed/${embedId}`}
                          title={content.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="rounded-lg"
                        />
                      </div>
                    )}
                    <p className="text-sm text-muted-foreground">{content.description}</p>
                    <Button
                      variant="outline"
                      className="w-full flex items-center gap-2"
                      onClick={() => window.open(content.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Watch on YouTube
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Actions */}
          <div className="mt-12 text-center space-y-6">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold gradient-text mb-4">Looking for More Ways to Feel Better?</h3>
              <p className="text-muted-foreground mb-6">
                Explore our other wellness tools designed to support your mental health journey.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" onClick={() => window.location.href = '/quiz'}>
                Take Wellness Quiz
              </Button>
              <Button variant="outline" onClick={() => window.location.href = '/games'}>
                Play Relaxing Games
              </Button>
              <Button variant="outline" onClick={() => window.location.href = '/dashboard'}>
                View Dashboard
              </Button>
            </div>
          </div>

          {/* Helpful Tips */}
          <Card className="mt-8 card-glow">
            <CardHeader>
              <CardTitle className="text-center gradient-text">💡 Wellness Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">🎭 Comedy Benefits</h4>
                  <ul className="space-y-1">
                    <li>• Reduces stress hormones</li>
                    <li>• Boosts mood naturally</li>
                    <li>• Improves social connections</li>
                    <li>• Enhances immune function</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">🎵 Music Benefits</h4>
                  <ul className="space-y-1">
                    <li>• Lowers anxiety levels</li>
                    <li>• Improves sleep quality</li>
                    <li>• Enhances focus and concentration</li>
                    <li>• Promotes relaxation response</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ContentRecommendations;