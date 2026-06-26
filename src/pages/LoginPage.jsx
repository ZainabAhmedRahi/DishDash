import { useState } from "react";
import { useApp } from "../context/AppContext";

const FOOD_IMAGES = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
];

const MODES = [
  { key: "customer",   label: "Customer",   email: "customer@demo.com",   password: "demo" },
  { key: "restaurant", label: "Restaurant", email: "restaurant@demo.com", password: "demo" },
  { key: "admin",      label: "Admin",      email: "admin@demo.com",      password: "demo" },
];

export default function LoginPage() {
  const { login } = useApp();
  const [mode, setMode]         = useState("customer");
  const [email, setEmail]       = useState("customer@demo.com");
  const [password, setPassword] = useState("demo");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const selectMode = (m) => { setMode(m.key); setEmail(m.email); setPassword(m.password); setError(""); };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 400));
    const res = login(email, password);
    if (!res.success) setError(res.error);
    setLoading(false);
  };

  return (
    <div className="login-page">
      {/* Left photo grid */}
      <div className="login-visual">
        {FOOD_IMAGES.map((src, i) => (
          <div key={i} className="login-visual-img" style={{ backgroundImage: `url(${src})` }} />
        ))}
        <div className="login-visual-overlay">
          <div className="login-visual-text">
            <h1>Delicious food,<br />delivered to you</h1>
            <p>Order from the best local restaurants with fast delivery right to your door.</p>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="login-right">
        <div className="login-card">
          <div className="login-logo">DishDash</div>
          <p className="login-tagline">Sign in to continue</p>

          <div className="login-role-tabs">
            {MODES.map(m => (
              <button key={m.key} type="button" className={`login-role-tab ${mode === m.key ? "active" : ""}`} onClick={() => selectMode(m)}>
                {m.label}
              </button>
            ))}
          </div>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="form-group" style={{ marginBottom: 24 }}>
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }} disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p style={{ marginTop: 24, fontSize: 12, color: "var(--slate-400)", textAlign: "center", lineHeight: 1.6 }}>
            This is a demo project. Use the tabs above to switch between roles and credentials are pre-filled for you.
          </p>
        </div>
      </div>
    </div>
  );
}
