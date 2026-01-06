import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import HRDashboard from './pages/HRDashboard';
import PMDashboard from './pages/PMDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/hr/*" element={
            <ProtectedRoute roles={['HR_ADMIN']}>
              <HRDashboard />
            </ProtectedRoute>
          } />

          <Route path="/pm/*" element={
            <ProtectedRoute roles={['PROJECT_MANAGER', 'HR_ADMIN']}>
              <PMDashboard />
            </ProtectedRoute>
          } />

          <Route path="/employee/*" element={
            <ProtectedRoute roles={['EMPLOYEE']}>
              <EmployeeDashboard />
            </ProtectedRoute>
          } />

          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
