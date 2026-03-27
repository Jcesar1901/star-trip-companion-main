import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AppProvider, useApp } from "@/contexts/AppContext";
import Index from "./pages/Index";
import ReservationPage from "./pages/ReservationPage";
import NotificationsPage from "./pages/NotificationsPage";
import SettingsPage from "./pages/SettingsPage";
import MyReservationsPage from "./pages/MyReservationsPage";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";
import BottomNav from "./components/BottomNav";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isLoggedIn, authLoading } = useApp();
  if (authLoading) {
    return <div className="min-h-screen bg-background" />;
  }
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AppRoutes = () => {
  const { isLoggedIn, authLoading } = useApp();
  const location = useLocation();

  if (authLoading) {
    return <div className="min-h-screen bg-background" />;
  }

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={isLoggedIn ? <Navigate to="/" replace /> : <LoginPage />} />
        <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
        <Route path="/reserva" element={<ProtectedRoute><ReservationPage /></ProtectedRoute>} />
        <Route path="/reserva/:id" element={<ProtectedRoute><ReservationPage /></ProtectedRoute>} />
        <Route path="/notificacoes" element={
          <ProtectedRoute>
            <NotificationsPage />
            <BottomNav />
          </ProtectedRoute>
        } />
        <Route path="/minhas-reservas" element={
          <ProtectedRoute>
            <MyReservationsPage />
            <BottomNav />
          </ProtectedRoute>
        } />
        <Route path="/configuracoes" element={
          <ProtectedRoute>
            <SettingsPage />
            <BottomNav />
          </ProtectedRoute>
        } />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppProvider>
          <AppRoutes />
        </AppProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
