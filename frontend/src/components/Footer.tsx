import { Heart, Facebook, MessageCircle, Send, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Emergency Notice */}
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 mb-8">
          <div className="text-center">
            <h3 className="font-semibold text-destructive mb-2">Emergency Mental Health Notice</h3>
            <p className="text-sm text-muted-foreground">
              If you or someone you know feels suicidal or in crisis, please use our SOS button 
              for immediate help resources or contact emergency services immediately.
            </p>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold gradient-text">MOODIVERSE AI</h3>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              "We are here for you, whenever you need someone to talk to."
            </p>
            <p className="text-sm text-muted-foreground">
              Your trusted AI-powered mental health companion, designed specifically 
              for students seeking immediate, accessible, and stigma-free support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#collaboration" className="text-muted-foreground hover:text-primary transition-colors">Partnerships</a></li>
              <li><a href="#faq" className="text-muted-foreground hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Crisis Resources</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Support Center</a></li>
            </ul>
          </div>
        </div>

        {/* Connect With Us */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div>
              <h4 className="font-semibold mb-2">Connect With Us</h4>
              <div className="flex space-x-4">
                <Button size="sm" variant="outline" className="p-2">
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="p-2">
                  <MessageCircle className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="p-2">
                  <Send className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="p-2">
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="p-2">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                © 2024 MOODIVERSE AI. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Made with ❤️ for student mental health
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-8 pt-8 border-t border-border">
          <h4 className="font-semibold text-center mb-6">What Students Are Saying</h4>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "MOODIVERSE AI helped me through my toughest semester. The daily check-ins kept me accountable.",
                author: "Sarah M., College Junior"
              },
              {
                text: "Finally, mental health support that doesn't feel intimidating. The gamification makes it actually fun!",
                author: "Alex K., Graduate Student"
              },
              {
                text: "The AI chatbot is surprisingly understanding. It's like having a therapist available 24/7.",
                author: "Jamie L., High School Senior"
              }
            ].map((testimonial, index) => (
              <div key={index} className="card-wellness text-center">
                <p className="text-sm text-muted-foreground mb-3 italic">
                  "{testimonial.text}"
                </p>
                <p className="text-xs font-medium text-primary">
                  {testimonial.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};