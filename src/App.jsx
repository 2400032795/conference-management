import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard';
import AdminSubmissions from './pages/Admin/SubmissionsAdmin';
import AdminSchedule from './pages/Admin/Schedule';

// User Pages
import SubmitPaperPage from './pages/User/AddPaper';
import UserRegistrationPage from './pages/User/ConferenceRegistration';
import UserSchedulePage from './pages/User/ConferenceSchedule';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Navigate to="/user/schedule" />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/submissions" element={<AdminSubmissions />} />
        <Route path="/admin/schedule" element={<AdminSchedule />} />

        {/* User */}
        <Route path="/user/submit-paper" element={<SubmitPaperPage />} />
        <Route path="/user/register" element={<UserRegistrationPage />} />
        <Route path="/user/schedule" element={<UserSchedulePage />} />

        <Route path="*" element={<h1 style={{ textAlign: 'center', marginTop: '50px' }}>404 Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
