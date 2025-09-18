import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Menu, X, Heart, Shield, User } from "lucide-react";
import { LoginModal } from "./LoginModal";
import { ThemeToggle } from "./ThemeToggle";
import { SOSButton } from "./SOSButton";

export const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("Alex");

  const handleLogin = () =>{
    navigate("/login");
  }

  const handleSignup = () =>{
    navigate("/signup");
  }

  return (
    <>
      <header className="fixed top-0 w-full bg-card/80 backdrop-blur-md border-b border-border z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">MOODIVERSE AI</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="/quiz" className="text-foreground hover:text-primary transition-colors">
                Quiz
              </a>
              <a href="/games" className="text-foreground hover:text-primary transition-colors">
                Games
              </a>
              <a href="/recommendations" className="text-foreground hover:text-primary transition-colors">
                Content Recommendations
              </a>
              <div className="flex items-center space-x-4">
                <ThemeToggle />
                {isLoggedIn ? (
                  <>
                    <span className="text-foreground">Welcome back, <span className="font-semibold text-primary">{username}</span></span>
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-foreground" />
                    </div>
                  </>
                ) : (
                  <>
                  <Button
                    onClick={handleLogin}
                    className="btn-hero"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={handleSignup}
                    className="btn-hero"
                  >
                    SignUp
                  </Button>
                  </>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

              {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4">
              <div className="flex flex-col space-y-4">
                <a href="/" className="text-foreground hover:text-primary transition-colors">
                  Home
                </a>
                <a href="/quiz" className="text-foreground hover:text-primary transition-colors">
                  Quiz
                </a>
                <a href="/games" className="text-foreground hover:text-primary transition-colors">
                  Games
                </a>
                <a href="/recommendations" className="text-foreground hover:text-primary transition-colors">
                  Content Recommendations
                </a>
                
                {isLoggedIn ? (
                  <div className="flex items-center space-x-3 p-3 bg-secondary/30 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground">Welcome, <span className="font-semibold text-primary">{username}</span></span>
                  </div>
                 ) : (
                   <>
                     <Button
                       onClick={handleLogin}
                       className="btn-hero"
                     >
                       Login
                     </Button>
                     <Button
                       onClick={handleSignup}
                       className="btn-hero"
                     >
                       SignUp
                     </Button>
                   </>
                )}
              </div>
            </nav>
          )}
          </div>

        
      </header>
      {/* SOS Emergency Button */}
        <SOSButton />

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLoginSuccess={(user) => {
          setIsLoggedIn(true);
          setUsername(user.name);
          setIsLoginOpen(false);
        }}
       />
    </>
  );
};