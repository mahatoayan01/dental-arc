import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { SITE_SWITCHES } from './data/clinicData';
import Home from './pages/Home';
import About from './pages/About';
import Treatments from './pages/Treatments';
import TreatmentDetail from './pages/TreatmentDetail';
import Emergency from './pages/Emergency';
import VideoConsultation from './pages/VideoConsultation';
import PatientGuide from './pages/PatientGuide';
import DentalTips from './pages/DentalTips';
import Location from './pages/Location';
import Contact from './pages/Contact';
import BookAppointment from './pages/BookAppointment';
import Privacy from './pages/Privacy';
import OwnerLogin from './pages/OwnerLogin';
import OwnerDashboard from './pages/OwnerDashboard';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/treatments" element={<Treatments />} />
            <Route path="/treatments/:slug" element={<TreatmentDetail />} />
            <Route path="/emergency" element={<Emergency />} />
            {SITE_SWITCHES.showVideoConsult && (
              <Route path="/video-consultation" element={<VideoConsultation />} />
            )}
            <Route path="/patient-guide" element={<PatientGuide />} />
            <Route path="/tips" element={<DentalTips />} />
            <Route path="/location" element={<Location />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<BookAppointment />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/owner/login" element={<OwnerLogin />} />
            <Route path="/owner/dashboard" element={<OwnerDashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}
