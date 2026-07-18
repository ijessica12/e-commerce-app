
import { useAuth } from '../context/AuthContext'
import { Outlet, Navigate } from 'react-router-dom';

function protectedRoute() {
    const { user } = useAuth();
    if (!user) {
        return <Navigate to="/login" replace />
    }
    return <Outlet />
}

export default protectedRoute
