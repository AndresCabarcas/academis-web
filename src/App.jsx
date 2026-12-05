import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import Manual from './pages/Manual';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="scroll-progress-bar" aria-hidden="true" />
        <div className="flex min-h-screen flex-col bg-[#F6F7FB] font-sans text-[#16142A]">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/acerca" element={<About />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/privacidad" element={<Privacy />} />
              <Route path="/terminos" element={<Terms />} />
              <Route path="/manual" element={<Manual />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
