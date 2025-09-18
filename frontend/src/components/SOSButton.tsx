import { useState } from 'react';
import { Shield, Phone, MessageCircle, ExternalLink, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const SOSButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const emergencyResources = [
    {
      name: "National Suicide Prevention Lifeline",
      number: "988",
      description: "24/7 crisis support in English and Spanish"
    },
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      description: "Free 24/7 crisis support via text"
    },
    {
      name: "SAMHSA National Helpline",
      number: "1-800-662-4357",
      description: "Treatment referral and information service"
    },
    {
      name: "Emergency Services",
      number: "911",
      description: "For immediate emergency assistance"
    }
  ];

  const handleCall = (number: string) => {
    const cleanNumber = number.replace(/\D/g, '');
    if (cleanNumber) {
      window.location.href = `tel:${cleanNumber}`;
    }
  };

  return (
    <>
      {/* SOS Button - positioned lower */}
      <div className="fixed bottom-24 right-6 z-50">
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-full p-4 shadow-floating animate-pulse-soft"
        >
          <Shield className="w-6 h-6" />
          <span className="ml-2 font-semibold">SOS</span>
        </Button>
      </div>

      {/* Emergency Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md bg-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-destructive">Emergency Resources</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsModalOpen(false)}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6">
              If you're in crisis or having thoughts of self-harm, please reach out for help immediately.
            </p>

            <div className="space-y-3">
              {emergencyResources.map((resource, index) => (
                <div key={index} className="border border-border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-sm">{resource.name}</h3>
                    <Button
                      size="sm"
                      onClick={() => handleCall(resource.number)}
                      className="bg-destructive hover:bg-destructive/90 text-destructive-foreground h-8"
                    >
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </Button>
                  </div>
                  <p className="text-lg font-bold text-destructive">{resource.number}</p>
                  <p className="text-xs text-muted-foreground">{resource.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                Remember: You are not alone. Help is available 24/7.
              </p>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};