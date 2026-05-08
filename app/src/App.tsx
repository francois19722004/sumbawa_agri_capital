import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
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

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/strategy" element={<Strategy />} />
        <Route path="/opportunity" element={<Opportunity />} />
        <Route path="/financials" element={<Financials />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <LanguageProvider>
      <AuthProvider>
        <div className="relative min-h-screen bg-cream-50 text-ink">
          <div className="grain-overlay animate-grain" />

          {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}

          <Navigation />
          <main className="relative">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </LanguageProvider>
  );
}
