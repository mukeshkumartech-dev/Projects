/**
 * Main Application Component
 * 
 * This is the root component that sets up:
 * - React Query for data fetching and caching
 * - Toast notifications (Toaster and Sonner)
 * - Tooltip provider for UI tooltips
 * - React Router for navigation
 */

import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

// Page imports
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Portfolios from "./pages/Portfolios";
import Templates from "./pages/Templates";
import TemplateEditor from "./pages/TemplateEditor";
import PublicPortfolio from "./pages/PublicPortfolio";
import History from "./pages/History";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Subscriptions from "./pages/Subscriptions";
import NotFound from "./pages/NotFound";
import AdminApp from "../admin/src/App";
import "@/styles/admin.css";

// Initialize React Query client
const queryClient = new QueryClient();

// Component to handle redirection if user is already authenticated
const PublicOnlyRoute = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return null; // Or a loading spinner

  if (user) {
    if (user.email === "faas.mechdesign@gmail.com") {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Landing />} />
          <Route
            path="/auth"
            element={
              <PublicOnlyRoute>
                <Auth />
              </PublicOnlyRoute>
            }
          />
          <Route path="/portfolio/:portfolioId" element={<PublicPortfolio />} />

          {/* Admin routes */}
          <Route path="/admin/*" element={
            <div className="admin-area min-h-screen bg-background text-foreground font-sans">
              <AdminApp />
            </div>
          } />

          {/* Protected routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portfolios" element={<Portfolios />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/editor/template/:templateId" element={<TemplateEditor />} />
          <Route path="/editor/portfolio/:portfolioId" element={<TemplateEditor />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/subscriptions" element={<Subscriptions />} />

          {/* 404 catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
