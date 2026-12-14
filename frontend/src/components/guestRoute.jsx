
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/authContext";

function GuestRoute() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <h2>Checking authentication...</h2>;
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default GuestRoute;
