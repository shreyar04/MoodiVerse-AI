import { Card } from "@/components/ui/card";
import { Brain, MessageCircle, Gift } from "lucide-react";

export const HowItWorksSection = () => {
  const steps = [
    {
      step: 1,
      title: "Start with \"Analyse Yourself\"",
      description: "Begin your wellness journey by clicking our simple analysis button",
      icon: Brain,
      color: "text-primary"
    },
    {
      step: 2,
      title: "Take a Short Fun Quiz",
      description: "Complete our engaging mood assessment using emojis and interactive questions",
      icon: MessageCircle,
      color: "text-accent"
    },
    {
      step: 3,
      title: "Get Suggestions + Rewards",
      description: "Receive personalized coping strategies and earn wellness points for your progress",
      icon: Gift,
      color: "text-secondary-dark"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple steps to start your mental wellness journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={step.step} className="relative">
                <Card className="card-wellness h-full text-center">
                  <div className="relative">
                    {/* Step Number */}
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                        {step.step}
                      </div>
                    </div>
                    
                    {/* Icon */}
                    <div className="flex justify-center mb-6 mt-6">
                      <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center animate-float">
                        <IconComponent className={`w-10 h-10 ${step.color}`} />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </Card>

                {/* Arrow connector (except for last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-primary"></div>
                    <div className="w-0 h-0 border-l-4 border-l-primary border-t-2 border-t-transparent border-b-2 border-b-transparent absolute right-0 top-1/2 transform -translate-y-1/2"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};