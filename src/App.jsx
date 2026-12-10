import React, { Component } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSiteEffects } from './hooks/useSiteEffects';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import Preloader from './components/Preloader';
import HomePage from './pages/HomePage';
import CareersPage from './pages/CareersPage';
import RecruiterPage from './pages/RecruiterPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import DeleteAccountPage from './pages/DeleteAccountPage';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '120px 24px', textAlign: 'center', color: '#fff' }}>
          <h2>Something went wrong</h2>
          <p style={{ color: '#aaa' }}>{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppLayout() {
  useSiteEffects();

  return (
    <>
      <Preloader />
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
    <ErrorBoundary>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
