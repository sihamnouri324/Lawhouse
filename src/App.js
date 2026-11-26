import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import Services from './components/Services';
import WhyChooseLawHouse from './components/WhyChooseLawHouse';
import LawyersSection from './components/Lawyers';
import AIConsultationSection from './components/AIConsultation';
import Internships from './components/Internships';
import InsuranceSection from './components/Insurance';
import SubscriptionsSection from './components/Subscriptions';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import FloatingChatbot from './components/FloatingChatbot';
import CourtIntro from './components/CourtIntro';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ConsultationAI from './pages/ConsultationAI';
import Avocats from './pages/Avocats';
import Assurance from './pages/Assurance';
import StageEtudiant from './pages/StageEtudiant';
import Abonnement from './pages/Abonnement';
import APropos from './pages/APropos';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import './index.css';

const Home = () => (
  <main>
    <Hero />
    <Welcome />
    <Services />
    <WhyChooseLawHouse />
    <LawyersSection />
    <AIConsultationSection />
    <Internships />
    <InsuranceSection />
    <SubscriptionsSection />
    <Reviews />
    <Footer />
  </main>
);

function App() {
  const [showIntro, setShowIntro] = useState(() => localStorage.getItem('lawhouse_intro_seen') !== 'yes');

  useEffect(() => {
    if (!showIntro) return undefined;
    const timer = setTimeout(() => {
      localStorage.setItem('lawhouse_intro_seen', 'yes');
      setShowIntro(false);
    }, 6800);
    return () => clearTimeout(timer);
  }, [showIntro]);

  const closeIntro = () => {
    localStorage.setItem('lawhouse_intro_seen', 'yes');
    setShowIntro(false);
  };

  return (
    <AuthProvider>
      <Router>
        <AnimatePresence>{showIntro && <CourtIntro onSkip={closeIntro} />}</AnimatePresence>
        <div className="min-h-screen bg-law-black text-white">
          <Toaster position="top-right" toastOptions={{ style: { background: '#1a1a1a', color: '#ffffff', border: '1px solid rgba(251, 191, 36, 0.3)' } }} />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/connexion" element={<Login />} />
            <Route path="/inscription" element={<Register />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/consultation-ia" element={<ProtectedRoute><ConsultationAI /></ProtectedRoute>} />
            <Route path="/avocats" element={<ProtectedRoute><Avocats /></ProtectedRoute>} />
            <Route path="/assurance" element={<ProtectedRoute><Assurance /></ProtectedRoute>} />
            <Route path="/stage-etudiant" element={<ProtectedRoute><StageEtudiant /></ProtectedRoute>} />
            <Route path="/abonnement" element={<ProtectedRoute><Abonnement /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute role="admin"><Admin /></ProtectedRoute>} />
          </Routes>
          <FloatingChatbot />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
