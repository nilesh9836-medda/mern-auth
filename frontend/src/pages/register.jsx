
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Register() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrorMessage("");
        setSuccessMessage("");
    };

    const validateForm = () => {
        const { username, email, password, confirmPassword } = formData;

        const cleanUsername = username.trim().toLowerCase();
        const cleanEmail = email.trim().toLowerCase();

        const usernameRegex = /^[a-z0-9_]{3,20}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

        if (!cleanUsername || !cleanEmail || !password || !confirmPassword) {
            return "All fields are required.";
        }

        if (!usernameRegex.test(cleanUsername)) {
            return "Username must contain 3-20 letters, numbers or underscores.";
        }

        if (!emailRegex.test(cleanEmail)) {
            return "Please enter a valid email address.";
        }

        if (!passwordRegex.test(password)) {
            return "Password must contain uppercase, lowercase, number, special character and at least 8 characters.";
        }

        if (password !== confirmPassword) {
            return "Passwords do not match.";
        }

        if (new TextEncoder().encode(password).length > 72) {
            return "Password must not exceed 72 bytes.";
        }

        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrorMessage("");
        setSuccessMessage("");

        const validationError = validateForm();

        if (validationError) {
            setErrorMessage(validationError);
            return;
        }

        setSubmitting(true);

        try {
            const response = await api.post("/auth/register", {
                username: formData.username.trim().toLowerCase(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                confirmPassword: formData.confirmPassword
            });

            setSuccessMessage(response.data.message);

            setFormData({
                username: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Registration failed. Please try again.";

            setErrorMessage(message);

        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="page-style">
            <h1>Create Account</h1>
            <p>Register to get started.</p>

            {errorMessage && (
                <p role="alert" style={{ color: "red" }}>
                    {errorMessage}
                </p>
            )}

            {successMessage && (
                <p role="status" style={{ color: "green" }}>
                    {successMessage}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        autoComplete="username"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="new-password"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="confirmPassword">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        autoComplete="new-password"
                        required
                    />
                </div>

                <button type="submit" disabled={submitting}>
                    {submitting ? "Creating account..." : "Register"}
                </button>
            </form>

            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

export default Register;
