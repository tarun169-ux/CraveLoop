
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
    const { user, foodPartner, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate("/", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
            alert("Unable to log out. Please try again.");
        }
    }

    return (
        <header className="navbar">
            <Link to="/" className="brand">
                Crave<span>Loop.</span>
            </Link>

            <nav className="nav-links">
                <Link to="/">Home</Link>

                {user && <Link to="/explore">Explore</Link>}

                {foodPartner && (
                    <Link to="/partner/dashboard">Dashboard</Link>
                )}

                {!user && !foodPartner && (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register" className="nav-cta">
                            Get started
                        </Link>
                    </>
                )}

                {(user || foodPartner) && (
                    <button className="nav-logout" onClick={handleLogout}>
                        Logout
                    </button>
                )}
            </nav>
        </header>
    );
}

export default Navbar;
