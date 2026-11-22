
import {
    useEffect,
    useState
} from "react";

import api from "../api/axios";
import AuthContext from "./auth-context";

async function fetchSession() {
    try {
        const response = await api.get("/api/auth/user/me");
        return {
            user: response.data.user,
            foodPartner: null
        };
    } catch (error) {
        if (error.response?.status !== 401) {
            throw error;
        }
    }

    try {
        const response = await api.get("/api/auth/food-partner/me");
        return {
            user: null,
            foodPartner: response.data.foodPartner
        };
    } catch (error) {
        if (error.response?.status !== 401) {
            throw error;
        }
    }

    return {
        user: null,
        foodPartner: null
    };
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [foodPartner, setFoodPartner] = useState(null);
    const [loading, setLoading] = useState(true);

    async function refreshSession() {
        setLoading(true);

        try {
            const session = await fetchSession();
            setUser(session.user);
            setFoodPartner(session.foodPartner);
            return session.user || session.foodPartner;
        } finally {
            setLoading(false);
        }
    }

    async function logout() {
        try {
            if (user) {
                await api.get("/api/auth/user/logout");
            } else if (foodPartner) {
                await api.get("/api/auth/food-partner/logout");
            }
        } finally {
            setUser(null);
            setFoodPartner(null);
        }
    }

    useEffect(() => {
        let active = true;

        fetchSession()
            .then((session) => {
                if (active) {
                    setUser(session.user);
                    setFoodPartner(session.foodPartner);
                }
            })
            .catch((error) => {
                console.error("Session check failed:", error);
                if (active) {
                    setUser(null);
                    setFoodPartner(null);
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    const value = {
        user,
        foodPartner,
        loading,
        isAuthenticated: Boolean(user || foodPartner),
        accountType: user ? "user" : foodPartner ? "food-partner" : null,
        refreshSession,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
