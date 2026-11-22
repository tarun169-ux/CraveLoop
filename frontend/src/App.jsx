
import { Routes, Route, useLocation } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/login";
import Register from "./pages/register";
import Explore from "./pages/explore";
import PartnerDashboard from "./pages/partnerdashboard";

import Navbar from "./components/navbar";
import ProtectedRoute from "./components/protectedroutes";

import "./App.css";
import "./pages/Auth.css";

function App() {
    const location = useLocation();

    return (
        <>
            {/* Landing already has its own navigation */}
            {location.pathname !== "/" && <Navbar />}

            <Routes>
                <Route path="/" element={<Landing />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/explore"
                    element={
                        <ProtectedRoute allowedRole="user">
                            <Explore />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/partner/dashboard"
                    element={
                        <ProtectedRoute allowedRole="food-partner">
                            <PartnerDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={
                        <main className="page-message">
                            <h1>404 — Page not found</h1>
                            <a href="/">Return to CraveLoop</a>
                        </main>
                    }
                />
            </Routes>
        </>
    );
}

export default App;
