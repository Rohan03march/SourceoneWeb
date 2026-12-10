import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSiteEffects } from './hooks/useSiteEffects';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import HomePage from './pages/HomePage';
import CareersPage from './pages/CareersPage';
import RecruiterPage from './pages/RecruiterPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import DeleteAccountPage from './pages/DeleteAccountPage';

function AppLayout() {
  useSiteEffects();

  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />

          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers.html" element={<Navigate to="/careers" replace />} />
          <Route path="/jobs.html" element={<Navigate to="/careers" replace />} />

          <Route path="/recruiter" element={<RecruiterPage />} />
          <Route path="/recruiter.html" element={<Navigate to="/recruiter" replace />} />

          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy-policy.html" element={<Navigate to="/privacy-policy" replace />} />

          <Route path="/delete-account" element={<DeleteAccountPage />} />
          <Route path="/delete-account.html" element={<Navigate to="/delete-account" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
