import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const FAQSection = () => {
  const faqs = [
    {
      question: "What is MOODIVERSE AI?",
      answer: "MOODIVERSE AI is a comprehensive mental health support platform designed specifically for students. We use AI-powered chatbots, gamification, and wellness tools to provide immediate, personalized mental health support that's accessible, engaging, and stigma-free."
    },
    {
      question: "Who is MOODIVERSE AI for?",
      answer: "Our platform is designed for students of all ages, educational institutions, government agencies, and NGOs working in mental health. Whether you're an individual seeking personal support or an institution looking to implement mental health programs, we have solutions tailored for you."
    },
    {
      question: "Do you provide therapy?",
      answer: "MOODIVERSE AI provides mental health support and coping strategies, but we are not a replacement for professional therapy. We complement traditional mental health services by offering immediate support, wellness tools, and resources. If you're in crisis or need professional help, we encourage you to contact a licensed mental health professional."
    },
    {
      question: "Is my information private and secure?",
      answer: "Absolutely. We take your privacy seriously and use industry-standard encryption to protect your data. All conversations are confidential, and we never share your personal information with third parties without your explicit consent."
    },
    {
      question: "How does the gamification work?",
      answer: "Our platform includes wellness points, streak calendars, challenges, and leaderboards to make mental health care engaging. You earn points by completing mood check-ins, taking quizzes, engaging with content, and maintaining healthy habits. This helps motivate consistent self-care."
    },
    {
      question: "What should I do in a mental health crisis?",
      answer: "If you're experiencing a mental health crisis, please use our SOS emergency button for immediate resources, or contact emergency services, a crisis hotline, or go to your nearest emergency room. Our platform provides support but is not equipped for crisis intervention."
    }
  ];

  return (
    <section id="faq" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about MOODIVERSE AI
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="card-wellness border-0"
            >
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <div className="card-wellness inline-block">
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-6 h-6 text-primary" />
              <div>
                <h3 className="font-semibold">Still have questions?</h3>
                <p className="text-sm text-muted-foreground">
                  We're here to help! Send us your feedback or questions.
                </p>
              </div>
              <Button className="btn-secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};