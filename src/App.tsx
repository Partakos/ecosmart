import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Index from "./pages/Index";
import Login from "./pages/Login";
import TreePruning from "./pages/TreePruning";
import Pharmacies from "./pages/Pharmacies";
import EcoPoints from "./pages/EcoPoints";
import Ranking from "./pages/Ranking";
import AdminDashboard from "./pages/AdminDashboard";
import MonitoringDashboard from "./pages/MonitoringDashboard";
import EnvironmentalEducation from "./pages/EnvironmentalEducation";
import IrregularDisposal from "./pages/IrregularDisposal";
import VacantLotCleanup from "./pages/VacantLotCleanup";
import CommercialWaste from "./pages/CommercialWaste";
import ScheduleCollection from "./pages/ScheduleCollection";
import ConstructionWaste from "./pages/ConstructionWaste";
import EcoBoat from "./pages/EcoBoat";
import CanalCleanup from "./pages/CanalCleanup";
import CidadeLimpa from "./pages/CidadeLimpa";
import BulkyCollection from "./pages/BulkyCollection";
import Profile from "./pages/Profile";
import SimulationDashboard from "./pages/SimulationDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/ecopontos" element={<EcoPoints />} />
                <Route path="/agendar-coleta" element={<ScheduleCollection />} />
                <Route path="/poda" element={<TreePruning />} />
                <Route path="/farmacias" element={<Pharmacies />} />
                <Route path="/ranking" element={<Ranking />} />
                <Route path="/educacao" element={<EnvironmentalEducation />} />
                <Route path="/denuncia" element={<IrregularDisposal />} />
                <Route path="/terrenos" element={<VacantLotCleanup />} />
                <Route path="/residuos-comerciais" element={<CommercialWaste />} />
                <Route path="/entulho" element={<ConstructionWaste />} />
                <Route path="/ecoboat" element={<EcoBoat />} />
                <Route path="/canais" element={<CanalCleanup />} />
                <Route path="/cidade-limpa" element={<CidadeLimpa />} />
                <Route path="/volumosos" element={<BulkyCollection />} />
                <Route path="/perfil" element={<Profile />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/monitoramento" element={<MonitoringDashboard />} />
                <Route path="/simulacao" element={<SimulationDashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
