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
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #fffaf6 0%, #ffffff 100%)'
        }}>
            <div className="task-card" style={{ width: '100%', maxWidth: '440px', padding: '48px' }}>

                {/* LOGO SECTION */}
                <div className="text-center" style={{ marginBottom: '32px' }}>
                    <img src="/logo.png" alt="SkillBridge Logo" style={{ width: '120px', marginBottom: '16px' }} />
                    <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>SkillBridge</h1>
                    <p style={{ color: '#64748b', fontSize: '16px' }}>Learn, Manage, Succeed</p>
                </div>

                {/* LOGIN FORM */}
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '14px', color: '#475569' }}>Email</label>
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
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '14px', color: '#475569' }}>Password</label>
                        <input
                            type="password"
                            className="task-input"
                            placeholder="********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="task-btn" style={{ height: '54px', fontSize: '18px' }}>
                        Sign In
                    </button>
                </form>

                {/* DIVIDER */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    margin: '32px 0',
                    gap: '16px'
                }}>
                    <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
                    <span style={{ color: '#94a3b8', fontSize: '14px' }}>or</span>
                    <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
                </div>

                {/* DEMO BUTTON */}
                <button
                    onClick={handleDemoLogin}
                    style={{
                        width: '100%',
                        height: '54px',
                        background: '#f1f5f9',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#0f172a',
                        fontWeight: '700',
                        fontSize: '18px',
                        cursor: 'pointer',
                        transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#e2e8f0'}
                    onMouseOut={(e) => e.target.style.background = '#f1f5f9'}
                >
                    Try Demo Account
                </button>

                <p style={{
                    textAlign: 'center',
                    marginTop: '32px',
                    color: '#94a3b8',
                    fontSize: '12px',
                    lineHeight: '1.6'
                }}>
                    Demo credentials: Use any email and password (min 6 chars) to get started
                </p>

            </div>
        </div>
    );
}

export default Login;
