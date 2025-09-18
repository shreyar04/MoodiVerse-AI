import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Gamepad2, Sparkles } from "lucide-react";

const Games = () => {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const bubbleGameHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Calm Bubbles 🌸</title>
  <style>
    body {
      margin: 0;
      overflow: hidden;
      font-family: 'Segoe UI', sans-serif;
      background: linear-gradient(to top right, #a1c4fd, #c2e9fb);
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    #game-container {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .bubble {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle at top left, rgba(255,255,255,0.9), rgba(255,255,255,0.2));
      box-shadow: 0 0 20px rgba(255, 255, 255, 0.6);
      cursor: pointer;
      transition: transform 0.3s ease-out, opacity 0.3s ease-out;
    }

    .bubble:active {
      transform: scale(0.8);
    }

    #scoreboard {
      position: absolute;
      top: 20px;
      right: 20px;
      background: rgba(255, 255, 255, 0.3);
      padding: 10px 20px;
      border-radius: 20px;
      font-size: 18px;
      color: #333;
      backdrop-filter: blur(8px);
      font-weight: bold;
    }

    #message {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 32px;
      color: white;
      font-weight: bold;
      opacity: 0;
      transition: opacity 2s ease-out;
      text-shadow: 0 0 15px rgba(255,255,255,0.9);
    }

    /* Bubble Glow */
    @keyframes popGlow {
      from { box-shadow: 0 0 20px rgba(255,255,255,0.8); }
      to { box-shadow: 0 0 50px rgba(255,255,255,1); }
    }
  </style>
</head>
<body>
  <div id="game-container">
    <div id="scoreboard">Score: 0</div>
    <div id="message">Relax & Enjoy 🌸</div>
  </div>

  <script>
    const gameContainer = document.getElementById("game-container");
    const scoreboard = document.getElementById("scoreboard");
    const message = document.getElementById("message");
    let score = 0;

    const affirmations = [
      "Stay Calm 🌊",
      "Breathe Deeply 🌬",
      "You Are Loved 💖",
      "Relax & Enjoy 🌸",
      "Peace Within 🕊",
      "Shine Bright ✨"
    ];

    // Show changing relaxation messages
    function showMessage() {
      message.textContent = affirmations[Math.floor(Math.random() * affirmations.length)];
      message.style.opacity = "1";
      setTimeout(() => (message.style.opacity = "0"), 4000);
    }
    setInterval(showMessage, 7000);

    // Create bubbles
    function createBubble() {
      const bubble = document.createElement("div");
      const size = Math.random() * 60 + 30; // 30-90px
      bubble.classList.add("bubble");
      bubble.style.width = size + "px";
      bubble.style.height = size + "px";

      // Gradient colors
      const colors = [
        "rgba(255, 182, 193, 0.6)", // pink
        "rgba(173, 216, 230, 0.6)", // light blue
        "rgba(144, 238, 144, 0.6)", // light green
        "rgba(221, 160, 221, 0.6)"  // violet
      ];
      bubble.style.background = colors[Math.floor(Math.random() * colors.length)];

      // Random position
      bubble.style.left = Math.random() * (window.innerWidth - size) + "px";
      bubble.style.top = window.innerHeight + "px"; // start from bottom

      gameContainer.appendChild(bubble);

      // Floating animation (up + slight sideways drift)
      let drift = (Math.random() - 0.5) * 2; // -1 to 1
      let rise = setInterval(() => {
        let top = parseFloat(bubble.style.top);
        if (top < -100) {
          bubble.remove();
          clearInterval(rise);
        } else {
          bubble.style.top = top - 2 + "px";
          bubble.style.left = parseFloat(bubble.style.left) + drift + "px";
        }
      }, 20);

      // Pop bubble on click
      bubble.addEventListener("click", () => {
        score++;
        scoreboard.textContent = "Score: " + score;
        bubble.style.animation = "popGlow 0.3s alternate";
        bubble.style.transform = "scale(0)";
        bubble.style.opacity = "0";
        setTimeout(() => bubble.remove(), 300);
      });
    }

    // Generate bubbles every second
    setInterval(createBubble, 1000);
  </script>
</body>
</html>
  `;

  const flipCardGameHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Memory Card Game</title>
  <style>
    body {
      background-color: #121212;
      color: #f0f8ff;
      font-family: 'Segoe UI', sans-serif;
      text-align: center;
      padding: 20px;
      margin: 0;
    }

    h1 {
      color: aqua;
      margin-bottom: 20px;
    }

    .game-board {
      display: grid;
      grid-template-columns: repeat(4, 100px);
      gap: 15px;
      justify-content: center;
      margin-bottom: 20px;
    }

    .card {
      width: 100px;
      height: 100px;
      background-color: #1e1e1e;
      color: transparent;
      font-size: 2em;
      border: 2px solid aqua;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .card.flip {
      background-color: aqua;
      color: #121212;
    }

    #restartBtn {
      background-color: aqua;
      color: #121212;
      padding: 10px 20px;
      font-size: 16px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: 0.3s ease;
    }

    #restartBtn:hover {
      background-color: #00ffff;
    }
  </style>
</head>
<body>
  <h1>🧠 Memory Match Game</h1>
  <div class="game-board" id="gameBoard"></div>
  <button id="restartBtn">Restart</button>

  <script>
    const board = document.getElementById('gameBoard');
    const restartBtn = document.getElementById('restartBtn');

    const emojis = ['🐶', '🐱', '🐼', '🦊', '🐸', '🐵', '🐷', '🐯'];
    let cards = [...emojis, ...emojis]; // duplicate emojis to create pairs
    let flippedCards = [];
    let lockBoard = false;

    function shuffle(array) {
      for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
    }

    function createBoard() {
      board.innerHTML = '';
      shuffle(cards);

      cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.textContent = emoji;

        card.addEventListener('click', () => {
          if (lockBoard || card.classList.contains('flip')) return;

          card.classList.add('flip');
          flippedCards.push(card);

          if (flippedCards.length === 2) {
            checkForMatch();
          }
        });

        board.appendChild(card);
      });
    }

    function checkForMatch() {
      const [first, second] = flippedCards;
      const isMatch = first.dataset.emoji === second.dataset.emoji;

      if (!isMatch) {
        lockBoard = true;
        setTimeout(() => {
          first.classList.remove('flip');
          second.classList.remove('flip');
          lockBoard = false;
          flippedCards = [];
        }, 800);
      } else {
        flippedCards = [];
      }
    }

    restartBtn.addEventListener('click', () => {
      flippedCards = [];
      lockBoard = false;
      createBoard();
    });

    createBoard();
  </script>
</body>
</html>
  `;

  return (
    <div className="min-h-screen bg-gradient-calm">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold gradient-text mb-4">Wellness Games</h1>
            <p className="text-muted-foreground text-lg">Play relaxing games to boost your mood and well-being</p>
          </div>

          {!selectedGame && (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Bubble Game Card */}
              <Card className="card-glow hover:scale-105 transition-transform cursor-pointer" onClick={() => setSelectedGame('bubble')}>
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-center gradient-text">Calm Bubbles</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-muted-foreground">
                    Pop colorful bubbles and enjoy relaxing affirmations. Perfect for stress relief and mindfulness.
                  </p>
                  <div className="flex justify-center gap-2 text-sm">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">Relaxing</span>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">Mindful</span>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">Stress Relief</span>
                  </div>
                  <Button className="btn-hero w-full">
                    Play Calm Bubbles 🌸
                  </Button>
                </CardContent>
              </Card>

              {/* Memory Game Card */}
              <Card className="card-glow hover:scale-105 transition-transform cursor-pointer" onClick={() => setSelectedGame('memory')}>
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-blue-400 flex items-center justify-center">
                      <Gamepad2 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-center gradient-text">Memory Match</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-muted-foreground">
                    Challenge your memory with cute emoji cards. Great for cognitive exercise and focus training.
                  </p>
                  <div className="flex justify-center gap-2 text-sm">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">Memory</span>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">Focus</span>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">Brain Training</span>
                  </div>
                  <Button className="btn-hero w-full">
                    Play Memory Match 🧠
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {selectedGame && (
            <div className="space-y-6">
              <div className="text-center">
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedGame(null)}
                  className="mb-6"
                >
                  ← Back to Games
                </Button>
              </div>
              
              <Card className="card-glow">
                <CardContent className="p-0">
                  <iframe
                    srcDoc={selectedGame === 'bubble' ? bubbleGameHTML : flipCardGameHTML}
                    className="w-full h-[600px] rounded-lg"
                    frameBorder="0"
                    title={selectedGame === 'bubble' ? 'Calm Bubbles Game' : 'Memory Match Game'}
                  />
                </CardContent>
              </Card>
              
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  Take your time and enjoy the experience. Games are a great way to relax and boost your mood!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" onClick={() => window.location.href = '/quiz'}>
                    Take Wellness Quiz
                  </Button>
                  <Button variant="outline" onClick={() => window.location.href = '/recommendations'}>
                    View Content Recommendations
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Games;