
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { useState, useEffect } from "react";

import LoadingScreen from "./components/LoadingScreen";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import English from "./pages/English";
import Math from './pages/Math';
import BasicScience from './pages/BasicScience';
import NationalValues from './pages/NationalValues';
import SocialStudies from './pages/SocialStudies';
import DigitalLiteracy from './pages/DigitalLiteracy';
import Vocational from './pages/Vocational';
import EnglishAssessment from './pages/EnglishAssessment';
import MathAssessment from './pages/MathAssessment';
import ScienceAssessment from './pages/ScienceAssessment';
import SocialAssessment from './pages/SocialAssessment';
import VocationalAssessment from './pages/VocationalAssessment';
import DigitalLiteracyAssessment from './pages/DigitalLiteracyAssessment';


const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for the app
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // Show loading screen for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
  <ThemeProvider defaultTheme="light">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/english" element={<English />} />
            <Route path="/math" element={<Math />} />
            <Route path="/science" element={<BasicScience />} />
            <Route path="/social" element={<SocialStudies />} />
            <Route path="/digital" element={<DigitalLiteracy />} />
            <Route path="/vocational" element={<Vocational />} />
            <Route path="/english-assessment" element={<EnglishAssessment />} />
            <Route path="/math-assessment" element={<MathAssessment />} />
            <Route path="/science-assessment" element={<ScienceAssessment />} />
            <Route path="/social-assessment" element={<SocialAssessment />} />
            <Route path="/vocational-assessment" element={<VocationalAssessment />} />
            <Route path="/digital-literacy-assessment" element={<DigitalLiteracyAssessment />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
  );
};

export default App;
