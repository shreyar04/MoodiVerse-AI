
// src/components/QuizCore.tsx
import React, { useState } from "react";

interface Recommendation {
  comedy: { url: string; title: string };
  music: { url: string; title: string };
}

interface QuizCoreProps {
  onComplete?: () => void; // optional callback for dashboard flow
}

const quizQuestions = [
  {
    questionText: "How are you feeling today?",
    answerOptions: [
      { answerText: "Happy", score: 5 },
      { answerText: "Okay", score: 3 },
      { answerText: "Sad", score: 1 },
    ],
  },
  {
    questionText: "How much energy do you have?",
    answerOptions: [
      { answerText: "High", score: 5 },
      { answerText: "Moderate", score: 3 },
      { answerText: "Low", score: 1 },
    ],
  },
];

const getRecommendations = (score: number): Recommendation => {
  if (score >= 7) {
    return {
      comedy: { url: "https://youtu.be/dQw4w9WgXcQ", title: "Funny Standup" },
      music: { url: "https://youtu.be/3JZ_D3ELwOQ", title: "Happy Vibes" },
    };
  } else if (score >= 4) {
    return {
      comedy: { url: "https://youtu.be/abc123", title: "Light Comedy" },
      music: { url: "https://youtu.be/xyz456", title: "Chill Music" },
    };
  } else {
    return {
      comedy: { url: "https://youtu.be/def789", title: "Feel-Good Standup" },
      music: { url: "https://youtu.be/uvw000", title: "Relaxing Tunes" },
    };
  }
};

const QuizCore: React.FC<QuizCoreProps> = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswerOptionClick = (points: number) => {
    const newScore = score + points;
    setScore(newScore);

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setFinished(true);
      if (onComplete) onComplete();
    }
  };

  if (!finished) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">
          {quizQuestions[currentQuestion].questionText}
        </h2>
        <div className="space-y-2">
          {quizQuestions[currentQuestion].answerOptions.map((option, index) => (
            <button
              key={index}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg"
              onClick={() => handleAnswerOptionClick(option.score)}
            >
              {option.answerText}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ✅ Results + recommendations
  const recommendations = getRecommendations(score);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Score: {score}</h2>
      <p className="mb-6">Here are some recommendations for you:</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Comedy Recommendation */}
        <div>
          <h3 className="font-semibold mb-2">{recommendations.comedy.title}</h3>
          <iframe
            width="100%"
            height="250"
            src={`https://www.youtube.com/embed/${
              recommendations.comedy.url.split("youtu.be/")[1]?.split("?")[0]
            }`}
            title={recommendations.comedy.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Music Recommendation */}
        <div>
          <h3 className="font-semibold mb-2">{recommendations.music.title}</h3>
          <iframe
            width="100%"
            height="250"
            src={`https://www.youtube.com/embed/${
              recommendations.music.url.split("youtu.be/")[1]?.split("?")[0]
            }`}
            title={recommendations.music.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      <div className="mt-6">
        <button
          className="px-4 py-2 bg-green-600 text-white rounded-lg"
          onClick={onComplete}
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default QuizCore;
