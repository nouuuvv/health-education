import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';

function App() {
  return (
    <Router>
      <div className="relative w-full min-h-screen bg-wellness-navy overflow-hidden flex flex-col">
        {/* Background ambient effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-wellness-green/20 blur-[120px] rounded-full mix-blend-screen opacity-50 animate-pulse"></div>
          <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] bg-wellness-cyan/20 blur-[100px] rounded-full mix-blend-screen opacity-50"></div>
        </div>

        <Navbar />
        
        <div className="flex-grow z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/topic/:topicId" element={<TopicPage />} />
          </Routes>
        </div>

        <div className="z-10">
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
