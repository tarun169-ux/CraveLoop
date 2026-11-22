
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/useAuth";

function Login() {
    const [role, setRole] = useState("user");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { refreshSession } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            const endpoint = role === "user"
                ? "/api/auth/user/login"
                : "/api/auth/food-partner/login";

            await api.post(endpoint, { email, password });

            const account = await refreshSession();

            if (!account) {
                throw new Error("Login succeeded but session could not be verified.");
            }

            navigate(
                role === "user" ? "/explore" : "/partner/dashboard",
                { replace: true }
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <Link to="/" className="brand auth-brand">
                    Crave<span>Loop.</span>
                </Link>

                <p className="eyebrow">WELCOME BACK</p>
                <h1>Good food is waiting.</h1>
                <p className="auth-description">
                    Sign in and get back to discovering something delicious.
                </p>

                <div className="role-switch">
                    <button
                        type="button"
                        className={role === "user" ? "selected" : ""}
                        onClick={() => setRole("user")}
                    >
                        Food lover
                    </button>

                    <button
                        type="button"
                        className={role === "partner" ? "selected" : ""}
                        onClick={() => setRole("partner")}
                    >
                        Food partner
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <label>Email address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />

                    {error && <p className="form-error">{error}</p>}

                    <button className="primary-button" disabled={submitting}>
                        {submitting ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <p className="auth-bottom">
                    New to CraveLoop? <Link to="/register">Create an account</Link>
                </p>
            </section>
        </main>
    );
}

export default Login;
