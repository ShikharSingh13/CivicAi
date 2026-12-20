
import { Link } from 'react-router-dom'
import {
    Building2,
    User,
    Mail,
    Phone,
    Lock,
    ArrowRight
} from 'lucide-react'

function Register() {
    return (
        <div className="auth-page">
            <div className="auth-card register-card">

                <Link to="/" className="auth-brand">
                    <Building2 size={30} />
                    <span>Civic<span>Ai</span></span>
                </Link>

                <h2>Create Account</h2>
                <p className="auth-subtitle">
                    Join CivicAi and become a part of positive change.
                </p>

                <form>
                    <label>Full Name</label>
                    <div className="auth-input">
                        <User size={18} />
                        <input type="text" placeholder="Enter your full name" />
                    </div>

                    <label>Email Address</label>
                    <div className="auth-input">
                        <Mail size={18} />
                        <input type="email" placeholder="Enter your email" />
                    </div>

                    <label>Mobile Number</label>
                    <div className="auth-input">
                        <Phone size={18} />
                        <input type="tel" placeholder="Enter your mobile number" />
                    </div>

                    <label>Password</label>
                    <div className="auth-input">
                        <Lock size={18} />
                        <input type="password" placeholder="Create a password" />
                    </div>

                    <label>Confirm Password</label>
                    <div className="auth-input">
                        <Lock size={18} />
                        <input type="password" placeholder="Confirm your password" />
                    </div>

                    <button type="submit" className="auth-submit">
                        Create Account <ArrowRight size={18} />
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

                <Link to="/" className="back-home">← Back to Home</Link>

            </div>
        </div>
    )
}

export default Register
