import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from './UserContext';
import "./login.css"; // we'll add a few lines there

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login } = useUser();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Login failed");
        return;
      }
      login(data.user.name); // save user context
      navigate("/home");
    } catch (err) {
      console.error(err);
      setError("Network error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="title">RateMyClass</h1>
        <p className="subtitle">Login to access class reviews</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
          <button type="submit">Login</button>
        </form>

        {error && <p style={{ color: "#ef4444", marginTop: 12 }}>{error}</p>}

        <p className="signup">
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
