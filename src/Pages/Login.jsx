import { useState } from "react";

function Login({ setUser, setPage }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        if (email && password) {
            setUser({ name: "Demo User", email: email });
            setPage("dashboard");
        } else {
            alert("Please enter both email and password");
        }
    };

    const handleDemoLogin = () => {
        setUser({ name: "Demo User", email: "demo@skillbridge.com" });
        setPage("dashboard");
    };

    return (
        <div className="login-container">
            <div className="task-card login-card">

                {/* LOGO SECTION */}
                <div className="logo-section">
                    <img src="/logo.png" alt="SkillBridge Logo" className="logo-img" />
                    <h1 className="logo-title">SkillBridge</h1>
                    <p className="logo-subtitle">Learn, Manage, Succeed</p>
                </div>

                {/* LOGIN FORM */}
                <form onSubmit={handleLogin} className="login-form">
                    <div>
                        <label className="login-label">Email</label>
                        <input
                            type="email"
                            className="task-input"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="login-label">Password</label>
                        <input
                            type="password"
                            className="task-input"
                            placeholder="********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="task-btn signin-btn">
                        Sign In
                    </button>
                </form>

                {/* DIVIDER */}
                <div className="divider">
                    <div className="divider-line"></div>
                    <span className="divider-text">or</span>
                    <div className="divider-line"></div>
                </div>

                {/* DEMO BUTTON */}
                <button
                    onClick={handleDemoLogin}
                    className="demo-btn"
                >
                    Try Demo Account
                </button>

                <p className="login-footer-text">
                    Demo credentials: Use any email and password (min 6 chars) to get started
                </p>

            </div>
        </div>
    );
}

export default Login;
