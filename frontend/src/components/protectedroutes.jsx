
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function ProtectedRoute({ children, allowedRole }) {
    const { user, foodPartner, loading, accountType } = useAuth();

    if (loading) {
        return <div className="auth-loading">Checking your session...</div>;
    }

    if (!user && !foodPartner) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && accountType !== allowedRole) {
        return (
            <Navigate
                to={user ? "/explore" : "/partner/dashboard"}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;
