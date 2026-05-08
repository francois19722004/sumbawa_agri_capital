import { useState } from "react";
import { Routes, Route, useLocation, Outlet } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SplashScreen } from "@/components/SplashScreen";

import Home from "@/pages/Home";
import Strategy from "@/pages/Strategy";
import Opportunity from "@/pages/Opportunity";
import Financials from "@/pages/Financials";
import Contact from "@/pages/Contact";

import DashboardLayout from "@/pages/dashboard/DashboardLayout";
import Overview from "@/pages/dashboard/Overview";
import Performance from "@/pages/dashboard/Performance";
import Holdings from "@/pages/dashboard/Holdings";
import Distributions from "@/pages/dashboard/Distributions";
import Transactions from "@/pages/dashboard/Transactions";
import Operations from "@/pages/dashboard/Operations";
import OperationsLand from "@/pages/dashboard/OperationsLand";
import OperationsCrops from "@/pages/dashboard/OperationsCrops";
import OperationsSilo from "@/pages/dashboard/OperationsSilo";
import Harvests from "@/pages/dashboard/Harvests";
import StoragePage from "@/pages/dashboard/Storage";
import Deck from "@/pages/dashboard/Deck";
import Reports from "@/pages/dashboard/Reports";
import Statements from "@/pages/dashboard/Statements";
import Notifications from "@/pages/dashboard/Notifications";
import SettingsPage from "@/pages/dashboard/Settings";
import Support from "@/pages/dashboard/Support";

function MarketingLayout() {
  return (
    <>
      <Navigation />
      <main className="relative">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/strategy" element={<Strategy />} />
          <Route path="/opportunity" element={<Opportunity />} />
          <Route path="/financials" element={<Financials />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="performance" element={<Performance />} />
          <Route path="holdings" element={<Holdings />} />
          <Route path="distributions" element={<Distributions />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="operations" element={<Operations />} />
          <Route path="operations/land" element={<OperationsLand />} />
          <Route path="operations/crops" element={<OperationsCrops />} />
          <Route path="operations/silo" element={<OperationsSilo />} />
          <Route path="harvests" element={<Harvests />} />
          <Route path="storage" element={<StoragePage />} />
          <Route path="deck" element={<Deck />} />
          <Route path="reports" element={<Reports />} />
          <Route path="statements" element={<Statements />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <LanguageProvider>
      <AuthProvider>
        <div className="relative min-h-screen bg-cream-50 text-ink">
          {!isDashboard && <div className="grain-overlay animate-grain" />}

          {!splashDone && !isDashboard && (
            <SplashScreen onDone={() => setSplashDone(true)} />
          )}

          <AnimatedRoutes />
        </div>
      </AuthProvider>
    </LanguageProvider>
  );
}
