import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import useUserStore from './store/userStore';

// Modules v2.0
import CareerNavigator from './components/modules/CareerNavigator';
import ROICalculator from './components/modules/ROICalculator';
import AdmissionPredictor from './components/modules/AdmissionPredictor';
import LoanPortal from './components/modules/LoanPortal';
import MentorChat from './components/modules/MentorChat';
import ExamHub from './components/modules/ExamHub';
import UniversityCompare from './components/modules/UniversityCompare';
import SOPAssistant from './components/modules/SOPAssistant';
import ScholarshipFinder from './components/modules/ScholarshipFinder';
import VisaEstimator from './components/modules/VisaEstimator';
import TimelineGenerator from './components/modules/TimelineGenerator';
import DocumentAssistant from './components/modules/DocumentAssistant';
import EMIPlanner from './components/modules/EMIPlanner';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useUserStore();
  
  if (loading) return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo/20 border-t-indigo rounded-full animate-spin"></div>
    </div>
  );
  
  if (!user) return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Landing />} />
            
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/navigator" element={<ProtectedRoute><CareerNavigator /></ProtectedRoute>} />
            <Route path="/roi" element={<ProtectedRoute><ROICalculator /></ProtectedRoute>} />
            <Route path="/admission" element={<ProtectedRoute><AdmissionPredictor /></ProtectedRoute>} />
            <Route path="/loan" element={<ProtectedRoute><LoanPortal /></ProtectedRoute>} />
            <Route path="/mentor" element={<ProtectedRoute><div className="pt-24 px-10"><MentorChat /></div></ProtectedRoute>} />
            <Route path="/exam-hub" element={<ProtectedRoute><ExamHub /></ProtectedRoute>} />
            <Route path="/compare" element={<ProtectedRoute><UniversityCompare /></ProtectedRoute>} />
            <Route path="/sop" element={<ProtectedRoute><SOPAssistant /></ProtectedRoute>} />
            <Route path="/scholarships" element={<ProtectedRoute><ScholarshipFinder /></ProtectedRoute>} />
            <Route path="/visa" element={<ProtectedRoute><VisaEstimator /></ProtectedRoute>} />
            <Route path="/timeline" element={<ProtectedRoute><TimelineGenerator /></ProtectedRoute>} />
            <Route path="/docs" element={<ProtectedRoute><DocumentAssistant /></ProtectedRoute>} />
            <Route path="/emi" element={<ProtectedRoute><EMIPlanner /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
