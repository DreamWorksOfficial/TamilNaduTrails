import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import DestinationSelector from "@/components/DestinationSelector";
import GuideProfiles from "@/components/GuideProfiles";
import ItineraryBuilder from "@/components/ItineraryBuilder";
import TrustIndicators from "@/components/TrustIndicators";
import QuickBooking from "@/components/QuickBooking";
import Footer from "@/components/Footer";
import NotFound from "@/pages/not-found";

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <DestinationSelector />
        <GuideProfiles />
        <ItineraryBuilder />
        <TrustIndicators />
        <QuickBooking />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
