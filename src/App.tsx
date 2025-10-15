import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import StartSwiping from "./pages/StartSwiping";
import SuccessStories from "./pages/SuccessStories";
import StartBuilding from "./pages/StartBuilding";
import InstantApply from "./pages/InstantApply";
import ProfileBoost from "./pages/ProfileBoost";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/start-swiping" element={<StartSwiping />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/start-building" element={<StartBuilding />} />
          <Route path="/instant-apply" element={<InstantApply />} />
          <Route path="/profile-boost" element={<ProfileBoost />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
