import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import SkillsAnalysis from './pages/SkillsAnalysis';
import SalaryInsights from './pages/SalaryInsights';
import JobTrends from './pages/JobTrends';
import LocationAnalysis from './pages/LocationAnalysis';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/skills" element={<SkillsAnalysis />} />
            <Route path="/salary" element={<SalaryInsights />} />
            <Route path="/trends" element={<JobTrends />} />
            <Route path="/locations" element={<LocationAnalysis />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;