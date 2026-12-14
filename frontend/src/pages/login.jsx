
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/authContext";

function Login() {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [formData, setFormData] = useState({
        identifier: "",
        password: ""
    });

    const [errorMessage, setErrorMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrorMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");

        if (!formData.identifier.trim() || !formData.password) {
            setErrorMessage("Username/email and password are required.");
            return;
        }

        setSubmitting(true);

        try {
            const response = await api.post("/auth/login", {
                identifier: formData.identifier.trim(),
                password: formData.password
            });

            setUser(response.data.user);
            navigate("/dashboard", { replace: true });

        } catch (error) {
            setErrorMessage(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="page-style">
            <h1>Welcome Back</h1>
            <p>Login to your account.</p>

            {errorMessage && (
                <p role="alert" style={{ color: "red" }}>
                    {errorMessage}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="identifier">
                        Username or Email
                    </label>

                    <input
                        type="text"
                        id="identifier"
                        name="identifier"
                        value={formData.identifier}
                        onChange={handleChange}
                        autoComplete="username"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">
                        Password
                    </label>

                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                        required
                    />
                </div>

                <button type="submit" disabled={submitting}>
                    {submitting ? "Logging in..." : "Login"}
                </button>
            </form>

            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}

export default Login;
