import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MessageCircle, Bot, Gift } from "lucide-react";

interface MoodChatbotProps {
  onComplete: (points: number) => void;
  canTakeQuiz: boolean;
}

export const MoodChatbot = ({ onComplete, canTakeQuiz }: MoodChatbotProps) => {
  const [step, setStep] = useState<'mood' | 'quiz' | 'results' | 'recommendations'>('mood');
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);

  const moods = [
    { emoji: "😊", label: "Happy", value: "happy", color: "text-mood-happy" },
    { emoji: "😢", label: "Sad", value: "sad", color: "text-mood-sad" },
    { emoji: "😟", label: "Anxious", value: "anxious", color: "text-mood-anxious" },
    { emoji: "😡", label: "Angry", value: "angry", color: "text-mood-angry" },
    { emoji: "😔", label: "Depressed", value: "depressed", color: "text-mood-depressed" },
    { emoji: "😞", label: "Hopeless", value: "hopeless", color: "text-mood-hopeless" }
  ];

  const quizQuestions = [
    "Over the last 2 weeks, how often have you felt down, depressed, or hopeless?",
    "How often have you had little interest or pleasure in doing things?",
    "How often have you felt nervous, anxious, or on edge?",
    "How often have you been unable to stop or control worrying?",
    "How often have you had trouble falling or staying asleep?"
  ];

  const answerOptions = [
    { label: "Not at all", value: 0 },
    { label: "Several days", value: 1 },
    { label: "More than half the days", value: 2 },
    { label: "Nearly every day", value: 3 }
  ];

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
  };

  const handleStartQuiz = () => {
    if (!canTakeQuiz) {
      alert("You've reached your daily quiz limit. Come back tomorrow!");
      return;
    }
    setStep('quiz');
  };

  const handleQuizAnswer = (answer: number) => {
    const newAnswers = [...quizAnswers, answer];
    setQuizAnswers(newAnswers);

    if (currentQuizQuestion < quizQuestions.length - 1) {
      setCurrentQuizQuestion(currentQuizQuestion + 1);
    } else {
      setStep('results');
    }
  };

  const calculateScore = () => {
    return quizAnswers.reduce((sum, answer) => sum + answer, 0);
  };

  const getWellnessAdvice = () => {
    const score = calculateScore();
    
    if (score <= 4) {
      return {
        level: "Great",
        message: "You're doing well! Keep up the positive habits.",
        points: 50,
        color: "text-success"
      };
    } else if (score <= 9) {
      return {
        level: "Moderate",
        message: "Some areas to work on, but you're on the right track.",
        points: 40,
        color: "text-warning"
      };
    } else {
      return {
        level: "Needs Attention",
        message: "Consider reaching out for additional support.",
        points: 30,
        color: "text-destructive"
      };
    }
  };

  const standUpComedyLinks = [
    { title: "Hilarious Stand-up Comedy", url: "https://youtu.be/Tqsz6fjvhZM?si=75Md1vthZu97cfqk" },
    { title: "Comedy Gold Collection", url: "https://youtu.be/wQA68Oqr1qE?si=kjr6bDYuTK4L0KdU" },
    { title: "Best Comedy Moments", url: "https://youtu.be/IEfBBYmxtIo?si=JSFQcYn5XgyR7wyv" },
    { title: "Funny Stand-up Special", url: "https://youtu.be/qkxuFKqJXWY?si=wCllgDQ-dsgzvAGV" },
    { title: "Comedy Show Highlights", url: "https://youtu.be/havARbP7Fyk?si=0HOTWtCnBZHfjwR4" },
    { title: "Stand-up Comedy Best Bits", url: "https://youtu.be/rBHpA9lXcS0?si=sZy6c0lkJh0fuDE5" }
  ];

  const relaxingMusicLinks = [
    { title: "Relaxing Piano Music", url: "https://youtu.be/77ZozI0rw7w?si=wpE4bJ3JKxw0JpxK" },
    { title: "Calm Background Music", url: "https://youtu.be/hlWiI4xVXKY?si=8iI3HBk_Xq5LMfbj" }
  ];

  const getRandomRecommendations = () => {
    const comedyItems = standUpComedyLinks.sort(() => 0.5 - Math.random()).slice(0, 3);
    const musicItems = relaxingMusicLinks.sort(() => 0.5 - Math.random()).slice(0, 2);

    return [
      { category: "Stand-up Comedy", items: comedyItems },
      { category: "Relaxing Music", items: musicItems }
    ];
  };

  const getYouTubeId = (url: string) => {
    const regExp = /(?:youtu\.be\/|youtube\.com\/watch\?v=)([^?&]+)/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  };

  // ---------------- UI RENDER ----------------

  if (!canTakeQuiz && step === 'mood') {
    return (
      <Card className="card-wellness max-w-2xl mx-auto text-center">
        <div className="p-8">
          <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-bold mb-4">Daily Limit Reached</h2>
          <p className="text-muted-foreground mb-6">
            You've completed your daily quizzes! Come back tomorrow for more wellness activities.
          </p>
          <Button onClick={() => onComplete(0)} className="btn-secondary">
            Return to Dashboard
          </Button>
        </div>
      </Card>
    );
  }

  if (step === 'mood') {
    return (
      <Card className="card-wellness max-w-2xl mx-auto">
        <div className="p-8">
          <div className="text-center mb-8">
            <Bot className="w-16 h-16 mx-auto mb-4 text-primary animate-gentle-bounce" />
            <h2 className="text-2xl font-bold mb-2">Hi there! I'm your wellness companion</h2>
            <p className="text-muted-foreground">How are you feeling today? Select the emoji that best represents your mood.</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {moods.map((mood) => (
              <button
                key={mood.value}
                onClick={() => handleMoodSelect(mood.value)}
                className={`mood-emoji ${selectedMood === mood.value ? 'ring-2 ring-primary wellness-glow' : ''}`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">{mood.emoji}</div>
                  <div className={`text-sm font-medium ${mood.color}`}>{mood.label}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center">
            <Button
              onClick={handleStartQuiz}
              disabled={!selectedMood}
              className={`btn-hero ${!selectedMood ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {selectedMood ? 'Continue to Wellness Quiz' : 'Please select your mood first'}
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  if (step === 'quiz') {
    return (
      <Card className="card-wellness max-w-2xl mx-auto">
        <div className="p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Wellness Check-in</h3>
              <span className="text-sm text-muted-foreground">
                Question {currentQuizQuestion + 1} of {quizQuestions.length}
              </span>
            </div>
            <Progress value={((currentQuizQuestion + 1) / quizQuestions.length) * 100} className="h-2" />
          </div>

          <div className="mb-8">
            <h4 className="text-xl mb-6">{quizQuestions[currentQuizQuestion]}</h4>
            
            <div className="space-y-3">
              {answerOptions.map((option) => (
                <Button
                  key={option.value}
                  onClick={() => handleQuizAnswer(option.value)}
                  variant="outline"
                  className="w-full text-left justify-start h-auto py-4 hover:bg-primary/10 hover:border-primary"
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (step === 'results') {
    const advice = getWellnessAdvice();
    
    return (
      <Card className="card-wellness max-w-2xl mx-auto">
        <div className="p-8 text-center">
          <Gift className="w-16 h-16 mx-auto mb-4 text-primary animate-gentle-bounce" />
          <h2 className="text-2xl font-bold mb-4">Wellness Assessment Complete!</h2>
          <div className="mb-6">
            <div className={`text-4xl font-bold mb-2 ${advice.color}`}>
              {advice.level}
            </div>
            <p className="text-muted-foreground mb-4">{advice.message}</p>
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full">
              <Gift className="w-5 h-5 text-primary" />
              <span className="font-semibold text-primary">+{advice.points} Wellness Points Earned!</span>
            </div>
          </div>

          <Button onClick={() => setStep('recommendations')} className="btn-hero mb-4">
            Get Personalized Recommendations
          </Button>
        </div>
      </Card>
    );
  }

  if (step === 'recommendations') {
    const recommendations = getRandomRecommendations();
    
    return (
      <Card className="card-wellness max-w-4xl mx-auto">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">Personalized Wellness Recommendations</h2>
            <p className="text-muted-foreground">Based on your mood and responses, here are some activities that might help:</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {recommendations.map((rec, index) => (
              <Card key={index} className="border border-border p-4">
                <h4 className="font-semibold mb-3 text-primary">{rec.category}</h4>
                <div className="space-y-4">
                  {rec.items.map((item, itemIndex) => {
                    const videoId = getYouTubeId(item.url);
                    if (!videoId) return null;
                    return (
                      <div key={itemIndex} className="aspect-video">
                        <iframe
                          width="100%"
                          height="100%"
                          src={`https://www.youtube.com/embed/${videoId}`}
                          title={item.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="rounded-lg"
                        ></iframe>
                      </div>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center space-y-4">
            <Button onClick={() => window.location.href = '/dashboard/games'} className="btn-secondary mr-4">
              Play Wellness Games
            </Button>
            <Button onClick={() => onComplete(getWellnessAdvice().points)} className="btn-hero">
              Return to Dashboard
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return null;
};
