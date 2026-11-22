
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/useAuth";

function Register() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [role, setRole] = useState(() =>
        searchParams.get("role") === "partner"
            ? "partner"
            : "user"
    );

    const [formData, setFormData] = useState({
        fullname: "",
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { refreshSession } = useAuth();

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            if (role === "user") {
                await api.post("/api/auth/user/register", {
                    fullname: formData.fullname,
                    email: formData.email,
                    password: formData.password
                });
            } else {
                await api.post("/api/auth/food-partner/register", {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                });
            }

            await refreshSession();

            if (role === "user") {
                navigate("/explore");
            } else {
                navigate("/partner/dashboard");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">

            <div className="auth-card">

                <Link to="/" className="auth-brand">
                    craveloop<span>.</span>
                </Link>

                <span className="eyebrow">
                    JOIN THE COMMUNITY
                </span>

                <h1>Create your account</h1>

                <p className="auth-description">
                    Discover food, share your creations and
                    become part of the CraveLoop community.
                </p>

                {/* ACCOUNT TYPE SELECTION */}

                <div className="role-switch">

                    <button
                        type="button"
                        className={role === "user" ? "active" : ""}
                        onClick={() => {
                            setRole("user");
                            setError("");
                        }}
                    >
                        Food Lover
                    </button>

                    <button
                        type="button"
                        className={role === "partner" ? "active" : ""}
                        onClick={() => {
                            setRole("partner");
                            setError("");
                        }}
                    >
                        Food Partner
                    </button>

                </div>

                {/* REGISTRATION FORM */}

                <form onSubmit={handleSubmit}>

                    {role === "user" ? (

                        <div className="form-group">
                            <label>Full Name</label>

                            <input
                                type="text"
                                name="fullname"
                                placeholder="Enter your full name"
                                value={formData.fullname}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    ) : (

                        <div className="form-group">
                            <label>Restaurant / Partner Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter restaurant or partner name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    )}

                    <div className="form-group">
                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={6}
                            required
                        />
                    </div>

                    {error && (
                        <p className="form-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="primary-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating Account..."
                            : role === "user"
                                ? "Create Food Lover Account"
                                : "Register as Food Partner"}
                    </button>

                </form>

                <p className="auth-bottom">
                    Already have an account?{" "}
                    <Link to="/login">
                        Login
                    </Link>
                </p>

            </div>

        </main>
    );
}

export default Register;
