import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import QuizCore from "./QuizCore.tsx";
import "react-toastify/dist/ReactToastify.css";
import { 
  Heart, 
  User, 
  Trophy, 
  Calendar, 
  Target, 
  Brain, 
  Clock, 
  Gamepad2,
  MessageCircle
} from "lucide-react";
import { MoodChatbot } from "@/components/MoodChatbot";
import { WellnessCalendar } from "@/components/WellnessCalendar";
import { useWellnessActivity } from "@/hooks/useWellnessActivity";

//here QUIZ.tsx quiz logic 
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




export default function Dashboard() {
  const navigate = useNavigate();

  //Quiz.tsx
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


    //dashboard.tsx
  const [cookies, setCookie, removeCookie] = useCookies(["token"]);
  const [username, setUsername] = useState("");
  const { markTodayAsActive, calculateStreak } = useWellnessActivity();

  useEffect(() => {
    const verifyCookie = async () => {
      if (!cookies.token) {
        navigate("/");
        return;
      }
       try {
        const { data } = await axios.post("http://localhost:2004/api/dashboard", {});
        const { status, user } = data;

        if (status) {
          setUsername(user);
          toast.success(`Hello ${user}`, { position: "top-right" });
        } else {
          handleLogout(); // ✅ consistent logout
        }
      } catch (err) {
        console.error(err);
        handleLogout(); // fallback
      }
    };
    verifyCookie();
  }, [cookies, navigate]);

   
  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:2004/api/logout"); // ✅ expire cookie server-side
    } catch (err) {
      console.error("Logout failed:", err);
    }
    removeCookie("token");
    navigate("/login");
  };

  const [showChatbot, setShowChatbot] = useState(true);
  const [userData, setUserData] = useState({
    name: "Alex",
    wellnessPoints: 0,
    currentStreak: calculateStreak(),
    rank: 23,
    dailyQuizLimit: 2,
    quizzesToday: 0
  });

  // Update streak when component mounts
  useEffect(() => {
    setUserData(prev => ({
      ...prev,
      currentStreak: calculateStreak()
    }));
  }, []);

  const [challenges, setChallenges] = useState([
    {
      id: "mood-check",
      title: "Daily Mood Check",
      description: "Log your mood for today",
      progress: 100,
      points: 10,
      completed: true,
      icon: Heart
    },
    {
      id: "mindful-minutes",
      title: "Mindful Minutes",
      description: "Complete 5 minutes of breathing exercises",
      progress: 60,
      points: 15,
      completed: false,
      icon: Brain
    },
    {
      id: "quiz-master",
      title: "Quiz Master",
      description: "Take a wellness quiz",
      progress: userData.quizzesToday > 0 ? 100 : 0,
      points: 25,
      completed: userData.quizzesToday > 0,
      icon: Target
    },
    {
      id: "content-explorer",
      title: "Content Explorer",
      description: "Explore recommended wellness content",
      progress: Math.min(userData.wellnessPoints * 5, 100),
      points: 20,
      completed: userData.wellnessPoints >= 20,
      icon: Gamepad2
    }
  ]);

  // Update challenges when userData changes
  useEffect(() => {
    setChallenges(prev => prev.map(challenge => {
      if (challenge.id === "quiz-master") {
        return {
          ...challenge,
          progress: userData.quizzesToday > 0 ? 100 : 0,
          completed: userData.quizzesToday > 0
        };
      }
      if (challenge.id === "content-explorer") {
        return {
          ...challenge,
          progress: Math.min(userData.wellnessPoints * 5, 100),
          completed: userData.wellnessPoints >= 20
        };
      }
      return challenge;
    }));
  }, [userData]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">MOODIVERSE AI</h1>
                {username && (
                  <p className="text-sm text-muted-foreground">Hello, {username}!</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-warning" />
                <span className="font-semibold">{userData.wellnessPoints} points</span>
              </div>
              <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="p-2 rounded-full hover:bg-gray-100">
          <User className="w-6 h-6 text-secondary-foreground" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-40">
        <DropdownMenuItem onClick={handleLogout} className="text-red-500">
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {showChatbot ? (
          <MoodChatbot 
            onComplete={(points) => {
              setUserData(prev => ({ 
                ...prev, 
                wellnessPoints: prev.wellnessPoints + points,
                quizzesToday: prev.quizzesToday + 1,
                currentStreak: calculateStreak()
              }));
              markTodayAsActive(); // Mark today as active
              setShowChatbot(false);
            }}
            canTakeQuiz={userData.quizzesToday < userData.dailyQuizLimit}
          />
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Stats */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="card-wellness">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Wellness Points</p>
                      <p className="text-2xl font-bold text-primary">{userData.wellnessPoints}</p>
                    </div>
                    <Trophy className="w-8 h-8 text-warning" />
                  </div>
                </Card>

                <Card className="card-wellness">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Current Streak</p>
                      <p className="text-2xl font-bold text-accent">{userData.currentStreak} days</p>
                    </div>
                    <Calendar className="w-8 h-8 text-accent" />
                  </div>
                </Card>

                <Card className="card-wellness">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Community Rank</p>
                      <p className="text-2xl font-bold text-secondary-dark">#{userData.rank}</p>
                    </div>
                    <User className="w-8 h-8 text-secondary-dark" />
                  </div>
                </Card>
              </div>

              {/* Daily Challenges */}
              <Card className="card-wellness">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">Today's Wellness Challenges</h3>
                  <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                    {challenges.filter(c => c.completed).length}/{challenges.length} Complete
                  </Badge>
                </div>

                <div className="space-y-4">
                  {challenges.map((challenge) => {
                    const IconComponent = challenge.icon;
                    return (
                      <div key={challenge.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${challenge.completed ? 'bg-success/20' : 'bg-muted'}`}>
                              <IconComponent className={`w-5 h-5 ${challenge.completed ? 'text-success' : 'text-muted-foreground'}`} />
                            </div>
                            <div>
                              <h4 className="font-medium">{challenge.title}</h4>
                              <p className="text-sm text-muted-foreground">{challenge.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-primary">+{challenge.points} pts</div>
                            {challenge.completed && (
                              <Badge variant="secondary" className="bg-success/20 text-success text-xs">
                                ✓ Complete
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{challenge.progress}%</span>
                          </div>
                          <Progress value={challenge.progress} className="h-2" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="card-wellness">
                <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button 
                    className="btn-hero h-auto py-4 flex-col space-y-2"
                    onClick={() => setShowChatbot(true)}
                    disabled={userData.quizzesToday >= userData.dailyQuizLimit}
                  >
                    <MessageCircle className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-semibold">Analyse Yourself</div>
                      <div className="text-xs opacity-80">
                        {userData.quizzesToday >= userData.dailyQuizLimit 
                          ? 'Daily limit reached' 
                          : `${userData.dailyQuizLimit - userData.quizzesToday} quiz(es) remaining`
                        }
                      </div>
                    </div>
                  </Button>

                  <Button 
  className="btn-secondary h-auto py-4 flex-col space-y-2"
  onClick={() => navigate("/games")}
>
  <Gamepad2 className="w-6 h-6" />
  <div className="text-center">
    <div className="font-semibold">Play Games</div>
    <div className="text-xs opacity-80">Fun wellness games</div>
  </div>
</Button>


                  <Button className="btn-secondary h-auto py-4 flex-col space-y-2">
                    <Clock className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-semibold">Breathing Exercise</div>
                      <div className="text-xs opacity-80">Start mindful minutes</div>
                    </div>
                  </Button>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <WellnessCalendar streak={userData.currentStreak} />
              
              <Card className="card-wellness">
                <h3 className="text-lg font-semibold mb-4">Anonymous Leaderboard</h3>
                <div className="space-y-3">
                  {[
                    { rank: 1, name: "WellnessWarrior", points: 892 },
                    { rank: 2, name: "MindfulMaven", points: 756 },
                    { rank: 3, name: "CalmSeeker", points: 623 },
                    { rank: userData.rank, name: "You", points: userData.wellnessPoints, isUser: true }
                  ].map((user) => (
                    <div 
                      key={user.rank} 
                      className={`flex items-center justify-between p-2 rounded-lg ${
                        user.isUser ? 'bg-primary/10 border border-primary/20' : 'bg-muted/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          user.rank <= 3 ? 'bg-warning text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                          {user.rank}
                        </div>
                        <span className={`font-medium ${user.isUser ? 'text-primary' : ''}`}>
                          {user.name}
                        </span>
                      </div>
                      <span className="text-sm font-medium">{user.points} pts</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}