import { createContext, useState, useContext } from "react";

const AuthContext = createContext();
const API = "https://jsonplaceholder.typicode.com";
const DEMO_PASSWORD = "password123";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem("user");
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const login = async (username, password) => {
        const res = await fetch(`${API}/users?username=${encodeURIComponent(username)}`);
        if (!res.ok) throw new Error("Could not reach the server. Please try again.");
        const matches = await res.json();
        if (matches.length === 0 || password !== DEMO_PASSWORD) {
            throw new Error("Invalid username or password.");
        }
        const { id, name, email } = matches[0];
        const userData = { id, name, email, username: matches[0].username };

        setUser(userData);
        try {
            localStorage.setItem("user", JSON.stringify(userData));
        } catch {
            // Handle localStorage errors (e.g., quota exceeded)
        }
    };

    const logout = () => {
        setUser(null);
        try {
            localStorage.removeItem("user");
        } catch {
            // ignore
        }
    };

    return ( 
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    return useContext(AuthContext);
};