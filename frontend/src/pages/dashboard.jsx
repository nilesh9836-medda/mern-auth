
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import api from "../services/api";

function Dashboard() {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();

    const [loggingOut, setLoggingOut] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleLogout = async () => {
        setLoggingOut(true);
        setErrorMessage("");

        try {
            await api.post("/auth/logout");
            setUser(null);
            navigate("/login", { replace: true });

        } catch (error) {
            setErrorMessage(
                error.response?.data?.message ||
                "Logout failed. Please try again."
            );
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <div className="page-style">
            <h1>Dashboard</h1>

            <h2>Welcome, {user?.username}!</h2>

            <div>
                <p><strong>User ID:</strong> {user?.id}</p>
                <p><strong>Email:</strong> {user?.email}</p>
            </div>

            {errorMessage && (
                <p role="alert" style={{ color: "red" }}>
                    {errorMessage}
                </p>
            )}

            <button
                onClick={handleLogout}
                disabled={loggingOut}
            >
                {loggingOut ? "Logging out..." : "Logout"}
            </button>
        </div>
    );
}

export default Dashboard;
