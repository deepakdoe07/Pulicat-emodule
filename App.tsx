import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ModulesPage from './pages/ModulesPage';
import TribalPage from './pages/TribalPage';
import GamesPage from './pages/GamesPage';
import ChatbotWidget from './components/ChatbotWidget';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col text-slate-800 bg-slate-50 relative">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/modules" element={<ModulesPage />} />
            <Route path="/tribal-study" element={<TribalPage />} />
            <Route path="/games" element={<GamesPage />} />
          </Routes>
        </main>
        <ChatbotWidget />
        <Footer />
      </div>
    </Router>
  );
};

export default App;