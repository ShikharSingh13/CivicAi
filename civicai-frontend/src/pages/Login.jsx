
import { Link } from 'react-router-dom'
import { Building2, Mail, Lock, ArrowRight } from 'lucide-react'

function Login() {
    return (
        <div className="auth-page">
            <div className="auth-card">
                <Link to="/" className="auth-brand">
                    <Building2 size={30} />
                    <span>Civic<span>Ai</span></span>
                </Link>

                <h2>Welcome Back!</h2>
                <p className="auth-subtitle">
                    Login to access your CivicAi account.
                </p>

                <form>
                    <label>Email Address</label>
                    <div className="auth-input">
                        <Mail size={18} />
                        <input type="email" placeholder="Enter your email" />
                    </div>

                    <label>Password</label>
                    <div className="auth-input">
                        <Lock size={18} />
                        <input type="password" placeholder="Enter your password" />
                    </div>

                    <div className="auth-options">
                        <label className="remember-label">
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <a href="#forgot-password">Forgot Password?</a>
                    </div>

                    <button type="submit" className="auth-submit">
                        Login <ArrowRight size={18} />
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

                <Link to="/" className="back-home">← Back to Home</Link>
            </div>
        </div>
    )
}

export default Login
