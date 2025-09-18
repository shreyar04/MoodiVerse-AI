import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Header } from "@/components/Header";

interface Question {
  id: number;
  question: string;
  options: string[];
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question:
      "Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
  },
  {
    id: 2,
    question:
      "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
  },
  {
    id: 3,
    question: "Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
  },
  {
    id: 4,
    question: "Over the last 2 weeks, how often have you been bothered by feeling tired or having little energy?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
  },
  {
    id: 5,
    question: "Over the last 2 weeks, how often have you been bothered by poor appetite or overeating?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
  },
];

const contentRecommendations = {
  comedy: [
    { title: "Kevin Hart - Seriously Funny", url: "https://youtu.be/Tqsz6fjvhZM?si=75Md1vthZu97cfqk" },
    { title: "Dave Chappelle - Killin' Them Softly", url: "https://youtu.be/wQA68Oqr1qE?si=kjr6bDYuTK4L0KdU" },
    { title: "Gabriel Iglesias - I'm Not Fat", url: "https://youtu.be/IEfBBYmxtIo?si=JSFQcYn5XgyR7wyv" },
    { title: "Russell Peters - Comedy Central", url: "https://youtu.be/qkxuFKqJXWY?si=wCllgDQ-dsgzvAGV" },
    { title: "Trevor Noah - African American", url: "https://youtu.be/havARbP7Fyk?si=0HOTWtCnBZHfjwR4" },
    { title: "Amy Schumer - Live at the Apollo", url: "https://youtu.be/rBHpA9lXcS0?si=sZy6c0lkJh0fuDE5" },
  ],
  music: [
    { title: "Relaxing Piano Music - Peaceful", url: "https://youtu.be/77ZozI0rw7w?si=wpE4bJ3JKxw0JpxK" },
    { title: "Nature Sounds for Sleep", url: "https://youtu.be/hlWiI4xVXKY?si=8iI3HBk_Xq5LMfbj" },
  ],
};

// ✅ Helper function to extract video ID safely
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

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    return answers.reduce((sum, answer) => sum + answer, 0);
  };

  const getScoreMessage = (score: number) => {
    if (score <= 4)
      return { level: "Minimal", color: "text-green-600", message: "You're doing great! Keep up the positive mindset." };
    if (score <= 9)
      return { level: "Mild", color: "text-yellow-600", message: "Some ups and downs are normal. Consider some self-care activities." };
    if (score <= 14)
      return { level: "Moderate", color: "text-orange-600", message: "It might help to talk to someone or try some wellness activities." };
    return { level: "Severe", color: "text-red-600", message: "Please consider reaching out to a mental health professional." };
  };

  const showContentRecommendations = () => {
    setShowRecommendations(true);
  };

  const getRandomRecommendations = () => {
    const randomComedy = contentRecommendations.comedy[Math.floor(Math.random() * contentRecommendations.comedy.length)];
    const randomMusic = contentRecommendations.music[Math.floor(Math.random() * contentRecommendations.music.length)];
    return { comedy: randomComedy, music: randomMusic };
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setShowRecommendations(false);
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const score = calculateScore();
  const scoreInfo = getScoreMessage(score);
  const recommendations = getRandomRecommendations();

  return (
    <div className="min-h-screen bg-gradient-calm">
      <Header />

      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-4">Mental Wellness Quiz</h1>
            <p className="text-muted-foreground">Take a moment to reflect on how you've been feeling</p>
          </div>

          {!showResults && !showRecommendations && (
            <Card className="card-glow">
              <CardHeader>
                <div className="flex justify-between items-center mb-4">
                  <CardTitle className="text-xl">
                    Question {currentQuestion + 1} of {quizQuestions.length}
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="mb-4" />
              </CardHeader>
              <CardContent className="space-y-6">
                <h2 className="text-lg font-medium mb-6">{quizQuestions[currentQuestion].question}</h2>
                <div className="space-y-3">
                  {quizQuestions[currentQuestion].options.map((option, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full text-left justify-start p-4 h-auto hover:bg-primary/10"
                      onClick={() => handleAnswer(index)}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {showResults && !showRecommendations && (
            <Card className="card-glow">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Your Results</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="space-y-4">
                  <div className="text-6xl font-bold gradient-text">
                    {score}/{quizQuestions.length * 3}
                  </div>
                  <div className={`text-xl font-semibold ${scoreInfo.color}`}>{scoreInfo.level} Level</div>
                  <p className="text-muted-foreground max-w-md mx-auto">{scoreInfo.message}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={showContentRecommendations} className="btn-hero">
                    Get Recommendations
                  </Button>
                  <Button variant="outline" onClick={restartQuiz}>
                    Take Quiz Again
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {showRecommendations && (
            <div className="space-y-6">
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="text-2xl text-center gradient-text">Recommended Content</CardTitle>
                  <p className="text-center text-muted-foreground">Here are some curated recommendations to help you feel better</p>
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
                          src={`https://www.youtube.com/embed/${getYouTubeId(recommendations.comedy.url)}`}
                          title={recommendations.comedy.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="rounded-lg"
                        ></iframe>
                      </div>
                      <p className="text-sm text-muted-foreground">{recommendations.comedy.title}</p>
                    </div>

                    {/* Music Recommendation */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center gap-2">🎵 Relaxing Music</h3>
                      <div className="aspect-video">
                        <iframe
                          width="100%"
                          height="100%"
                          src={`https://www.youtube.com/embed/${getYouTubeId(recommendations.music.url)}`}
                          title={recommendations.music.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="rounded-lg"
                        ></iframe>
                      </div>
                      <p className="text-sm text-muted-foreground">{recommendations.music.title}</p>
                    </div>
                  </div>

                  <div className="mt-8 text-center space-y-4">
                    <p className="text-muted-foreground">Want to try some games too?</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button variant="outline" onClick={() => (window.location.href = "/games")}>
                        Play Games
                      </Button>
                      <Button variant="outline" onClick={restartQuiz}>
                        Back to dashboard
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Quiz;