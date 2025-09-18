import { Card } from "@/components/ui/card";
import { GraduationCap, Building, Globe, Users } from "lucide-react";

export const CollaborationSection = () => {
  const partnerships = [
    {
      icon: GraduationCap,
      title: "Universities & Colleges",
      description: "Campus-wide mental health programs and student wellness initiatives",
      stats: "500+ Institutions",
      color: "text-primary"
    },
    {
      icon: Building,
      title: "Schools & Districts",
      description: "K-12 mental health resources and early intervention programs",
      stats: "1,000+ Schools",
      color: "text-accent"
    },
    {
      icon: Globe,
      title: "Government Agencies",
      description: "Public health initiatives and policy development support",
      stats: "25+ Agencies",
      color: "text-secondary-dark"
    },
    {
      icon: Users,
      title: "NGOs & Nonprofits",
      description: "Community outreach and specialized mental health programs",
      stats: "150+ Organizations",
      color: "text-primary"
    }
  ];

  return (
    <section id="collaboration" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Partnerships</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Working together with educational institutions, government agencies, and nonprofits 
            to expand mental health access nationwide
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partnerships.map((partnership, index) => {
            const IconComponent = partnership.icon;
            return (
              <Card key={index} className="card-wellness text-center h-full hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                    <IconComponent className={`w-8 h-8 ${partnership.color}`} />
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {partnership.stats}
                  </div>
                  <h3 className="text-lg font-semibold">{partnership.title}</h3>
                </div>
                
                <p className="text-muted-foreground text-sm">
                  {partnership.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="card-gradient max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join Our Network</h3>
            <p className="text-lg mb-6">
              Interested in bringing MOODIVERSE AI to your institution? 
              Let's work together to make mental health support accessible to all students.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-card/60 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
                <span className="text-sm font-medium">✓ Custom Implementation</span>
              </div>
              <div className="bg-card/60 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
                <span className="text-sm font-medium">✓ Staff Training</span>
              </div>
              <div className="bg-card/60 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
                <span className="text-sm font-medium">✓ 24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};