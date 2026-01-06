import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, roles }) => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Check if user has at least one of the required roles
    // The backend returns roles as a list of strings "ROLE_NAME"
    // But my simplistic UserDetailsImpl usually returns "ROLE_XYZ"
    // In JwtResponse: roles is List<String> e.g. ["ROLE_EMPLOYEE"]
    // My route prop roles might be ['EMPLOYEE'] or ['ROLE_EMPLOYEE']
    // Let's normalize.

    const userRoles = user.roles || [];
    const hasRole = roles.some(role => userRoles.includes(role) || userRoles.includes(`ROLE_${role}`));

    if (roles && !hasRole) {
        // Redirect to their default dashboard or unauthorized page
        // For simplicity, just send to login or home
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
