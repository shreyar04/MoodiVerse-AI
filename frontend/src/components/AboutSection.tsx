import { Card } from "@/components/ui/card";
import { Heart, Users, Shield, Sparkles } from "lucide-react";

export const AboutSection = () => {
  const features = [
    {
      icon: Heart,
      title: "Student-Centered",
      description: "Designed specifically for the unique mental health needs of students",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Safe & Confidential",
      description: "Your privacy is our priority with secure, encrypted conversations",
      color: "text-accent"
    },
    {
      icon: Users,
      title: "Non-Stigmatizing",
      description: "A welcoming environment that removes barriers to seeking help",
      color: "text-secondary-dark"
    },
    {
      icon: Sparkles,
      title: "AI-Powered Support",
      description: "Advanced AI provides personalized coping strategies and resources",
      color: "text-primary"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">MOODIVERSE AI</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            We're revolutionizing mental health support for students with AI-powered tools, 
            gamification, and a supportive community that makes wellness engaging and accessible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="card-wellness text-center h-full">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                    <IconComponent className={`w-8 h-8 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <div className="card-gradient max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg">
              To create a world where every student has access to immediate, personalized mental health support 
              that's engaging, effective, and free from stigma. We believe technology can bridge the gap between 
              students and the help they need.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};