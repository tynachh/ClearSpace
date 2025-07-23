import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import MoodCheckPage from "./pages/MoodCheckPage";
import JournalPage from "./pages/JournalPage";
import MeditationPage from "./pages/MeditationPage";
import BalancePage from "./pages/BalancePage";
import PlannerPage from "./pages/PlannerPage";
import QuickBubblesPage from "./pages/QuickBubblesPage";
import FavoritesPage from "./pages/FavoritesPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/mood" component={MoodCheckPage} />
      <Route path="/journal" component={JournalPage} />
      <Route path="/meditation" component={MeditationPage} />
      <Route path="/balance" component={BalancePage} />
      <Route path="/planner" component={PlannerPage} />
      <Route path="/bubbles" component={QuickBubblesPage} />
      <Route path="/favorites" component={FavoritesPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-background transition-colors duration-300" style={{background: 'linear-gradient(135deg, var(--warm-white) 0%, var(--light-gray) 50%, var(--sage-light) 100%)'}}>
            <Navigation />
            <main className="pt-16">
              <Router />
            </main>
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
