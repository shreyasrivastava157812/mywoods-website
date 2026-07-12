import { useState } from "react";
import { FaLock } from "react-icons/fa";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleLogin = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const raw = {
                email: email,
                password: password,
            };

            const response = await fetch("https://mywoods-api.onrender.com/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(raw),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result = await response.json();
            localStorage.setItem("token", result?.token);
            window.location.reload(true);
            console.log(result);
        } catch (err) {
            console.error("Error:", err);
            setError("Invalid credentials. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container-wrapper">
            <form className="login-card" onSubmit={handleLogin}>
                <h2>Admin Login</h2>
                <p>Enter details below to access The Canopy Concept Inventory Dashboard.</p>

                {error && (
                    <div style={{
                        padding: "12px",
                        backgroundColor: "rgba(220, 53, 69, 0.08)",
                        color: "#dc3545",
                        borderRadius: "8px",
                        fontSize: "0.9rem",
                        marginBottom: "20px",
                        textAlign: "center",
                        fontWeight: "600"
                    }}>
                        {error}
                    </div>
                )}

                <div className="login-field">
                    <label>Email Address</label>
                    <input 
                        type="email" 
                        placeholder="admin@thecanopyconcept.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                    />
                </div>

                <div className="login-field">
                    <label>Password</label>
                    <input 
                        type="password" 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                </div>

                <button type="submit" className="login-btn" disabled={loading}>
                    <FaLock style={{ marginRight: "8px", fontSize: "14px", verticalAlign: "middle" }} />
                    {loading ? "Authenticating..." : "Login to CMS"}
                </button>
            </form>
        </div>
    );
};

export default Login;