import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/authContext';

function ProtectedRoute() {
    const { loading, isAuthenticated } = useAuth();

    if(loading) {
        return <p>Authentication checking...</p>;
    }

    if(!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;