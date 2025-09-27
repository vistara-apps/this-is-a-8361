import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import DrawDetails from './pages/DrawDetails';
import CreateDraw from './pages/CreateDraw';
import { DrawProvider } from './context/DrawContext';
import FloatingElements from './components/FloatingElements';

function App() {
  return (
    <DrawProvider>
      <Router>
        <div className="min-h-screen relative overflow-hidden">
          <FloatingElements />
          <Header />
          <main className="relative z-10">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/draw/:id" element={<DrawDetails />} />
              <Route path="/create" element={<CreateDraw />} />
            </Routes>
          </main>
        </div>
      </Router>
    </DrawProvider>
  );
}

export default App;