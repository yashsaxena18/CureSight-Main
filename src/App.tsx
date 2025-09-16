import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import SymptomChecker from "./pages/SymptomChecker";
import ReportAnalyzer from "./pages/ReportAnalyzer";
import CancerDetection from "./pages/CancerDetection";
import FindDoctors from "./pages/FindDoctors";
import EmergencyPractice from "./pages/EmergencyPractice";
import MedicineComparison from "./pages/MedicineComparison";
import DailyMonitoring from "./pages/DailyMonitoring";
import Dashboard from "./pages/Dashboard";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/symptom-checker" element={<SymptomChecker />} />
              <Route path="/report-analyzer" element={<ReportAnalyzer />} />
              <Route path="/cancer-detection" element={<CancerDetection />} />
              <Route path="/find-doctors" element={<FindDoctors />} />
              <Route path="/emergency-practice" element={<EmergencyPractice />} />
              <Route path="/medicine-comparison" element={<MedicineComparison />} />
              <Route path="/daily-monitoring" element={<DailyMonitoring />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
