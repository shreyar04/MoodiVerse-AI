import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Users, Building2, Globe } from "lucide-react";
import { LoginModal } from "./LoginModal";

export const HeroSection = () => {
  const [selectedUse, setSelectedUse] = useState<string>("");
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const useTypes = [
    {
      id: "personal",
      title: "Personal Use",
      icon: Heart,
      description: "Individual wellness and mental health support",
      color: "text-primary"
    },
    {
      id: "college",
      title: "College Use",
      icon: Users,
      description: "Campus-wide mental health resources for students",
      color: "text-accent"
    },
    {
      id: "govt-ngo",
      title: "Govt/NGO",
      icon: Building2,
      description: "Institutional mental health programs and support",
      color: "text-secondary-dark"
    }
  ];

  const handleGetStarted = () => {
    if (selectedUse) {
      // Direct to dashboard instead of just opening login modal
      window.location.href = '/dashboard';
    }
  };

  return (
    <>
      <section className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center animate-gentle-bounce">
                <Heart className="w-12 h-12 text-primary-foreground" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">MOODIVERSE AI</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
              Your Personal Mental Health Companion
            </p>
            
            <p className="text-lg text-foreground mb-8 max-w-2xl mx-auto">
              "We are here for you, whenever you need someone to talk to."
            </p>

            <div className="inline-flex items-center space-x-2 bg-card/60 backdrop-blur-sm px-6 py-3 rounded-full border border-border mb-12">
              <Globe className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Student-friendly • Non-stigmatizing • 24/7 Support</span>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8">
              How will you be using MOODIVERSE AI today?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {useTypes.map((type) => {
                const IconComponent = type.icon;
                return (
                  <Card
                    key={type.id}
                    className={`card-wellness cursor-pointer transition-all duration-300 hover:scale-105 ${
                      selectedUse === type.id 
                        ? 'ring-2 ring-primary shadow-floating' 
                        : 'hover:shadow-wellness'
                    }`}
                    onClick={() => setSelectedUse(type.id)}
                  >
                    <div className="text-center">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                          <IconComponent className={`w-8 h-8 ${type.color}`} />
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{type.title}</h3>
                      <p className="text-muted-foreground text-sm">{type.description}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={handleGetStarted}
              disabled={!selectedUse}
              className={`btn-hero text-lg px-12 py-6 ${!selectedUse ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {selectedUse ? 'Get Started' : 'Please select how you\'ll use MOODIVERSE AI'}
            </Button>
            
            {selectedUse && (
              <p className="text-sm text-muted-foreground mt-4 animate-fade-in">
                Join thousands of students finding their path to wellness
              </p>
            )}
          </div>
        </div>
      </section>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
};