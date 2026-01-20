import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Sign up failed");
        return;
      }
      // on success, navigate to login (or directly to home)
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Network error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="title">RateMyClass</h1>
        <p className="subtitle">Create an account</p>

        <form onSubmit={handleSignup}>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            required
          />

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
            placeholder="Create a password"
            required
          />

          <button type="submit">Create account</button>
        </form>

        {error && <p style={{ color: "#ef4444", marginTop: 12 }}>{error}</p>}

        <p className="signup">
          Already have an account? <a href="/">Log in</a>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
