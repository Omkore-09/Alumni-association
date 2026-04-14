// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import RoleBasedRoute from './components/RoleBasedRoute';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// Protected Pages
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Jobs from './pages/Jobs';
import Events from './pages/Events';
import Notifications from './pages/Notifications';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ✅ PUBLIC ROUTES - No login required */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* 🔒 PROTECTED ROUTES - Login required */}
          <Route path="/dashboard" element={
            <RoleBasedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMIN']}>
              <Dashboard />
            </RoleBasedRoute>
          } />
          
          <Route path="/profile" element={
            <RoleBasedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMIN']}>
              <Profile />
            </RoleBasedRoute>
          } />
          
          <Route path="/jobs" element={
            <RoleBasedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMIN']}>
              <Jobs />
            </RoleBasedRoute>
          } />
          
          <Route path="/events" element={
            <RoleBasedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMIN']}>
              <Events />
            </RoleBasedRoute>
          } />
          
          <Route path="/notifications" element={
            <RoleBasedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMIN']}>
              <Notifications />
            </RoleBasedRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;