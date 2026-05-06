import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import LetterPage from "./pages/LetterPage.tsx";
import DarkhaastPage from "./pages/DarkhaastPage.tsx";
import CountdownPage from "./pages/CountdownPage.tsx";
import ScrollLetterPage from "./pages/ScrollLetterPage.tsx";
import CakePage from "./pages/CakePage.tsx";
import VirtualHugsPage from "./pages/VirtualHugsPage.tsx";
import DigitalGiftsPage from "./pages/DigitalGiftsPage.tsx";
import CelebrationPage from "./pages/CelebrationPage.tsx";
import ThingsPage from "./pages/ThingsPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/letter" element={<LetterPage />} />
          <Route path="/darkhaast" element={<DarkhaastPage />} />
          <Route path="/countdown" element={<CountdownPage />} />
          <Route path="/scroll-letter" element={<ScrollLetterPage />} />
          <Route path="/cake" element={<CakePage />} />
          <Route path="/virtual-hugs" element={<VirtualHugsPage />} />
          <Route path="/digital-gifts" element={<DigitalGiftsPage />} />
          <Route path="/celebration" element={<CelebrationPage />} />
          <Route path="/things" element={<ThingsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
