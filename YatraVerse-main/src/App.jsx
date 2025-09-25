import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import VirtualPilgrimage from "@/pages/VirtualPilgrimage";
import EcoTracker from "./pages/EcoTrackers";
import SmartAssistant from "./pages/SmartAssistant";
import ARQuest from "./pages/ARQuest";
import SpiritualDashboard from "./pages/SpiritualDashboard";
import NotFound from "./pages/NotFound";
import AnimatedIntro from "./components/AnimatedIntro";
import OpeningScreen from "./components/OpeningScreen";

const App = () => {
  const [showOpening, setShowOpening] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowOpening(false), 1500); // optional
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black text-white w-full overflow-x-hidden">
      {/* Optional Animated Logo */}
      {showOpening && <AnimatedIntro />}

      {/* Hero Section */}
      <section className="h-screen">
        <OpeningScreen />
      </section>

      {/* Main App Content */}
      <section id="main-content" className="min-h-screen bg-black text-white">
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/virtual-pilgrimage" element={<VirtualPilgrimage />} />
              <Route path="/eco-tracker" element={<EcoTracker />} />
              <Route path="/smart-assistant" element={<SmartAssistant />} />
              <Route path="/ar-quest" element={<ARQuest />} />
              <Route path="/spiritual-dashboard" element={<SpiritualDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </section>
    </div>
  );
};

export default App;
