import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
    const {user, isAuthenticated, login, logout} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const redirectTo = location.state?.from || "/posts";

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username.trim() || !password) { 
            setError("Please enter both username and password.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            await login(username.trim(), password);
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(err.message);
            setSubmitting(false);
        }
    };

    if (isAuthenticated) {
        return (
            <div className="auth-card">
                <h2>You are now logged in</h2>
                <p>Welcome, <strong>{user.name}</strong>! ({user.email})</p>
                <button className="btn btn-primary" onClick={logout}>Log out</button>
            </div>
        );
    }

    return (
        <div className="auth-card">
            <h2>Log in</h2>
            <p className="auth-hint"> Demo Login: username <code>Samantha</code>, password <code>password123</code> </p>
            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                />
                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                />
                {error && <p className="error-message">{error}</p>}
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? "Logging in..." : "Log in"}
                </button>
            </form>
        </div>
    );
}

export default LoginPage;