import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {  Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Quiz from "./pages/Quiz";
import Games from "./pages/Games";
import ContentRecommendations from "./pages/ContentRecommendations";
import NotFound from "./pages/NotFound";
import ChatBot from "./components/chatbot/ChatBot.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/games" element={<Games />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/games" element={<Games />} />
          <Route path="/recommendations" element={<ContentRecommendations />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />  
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ChatBot/>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
