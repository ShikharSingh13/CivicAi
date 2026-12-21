
import { Link, useNavigate } from 'react-router-dom'
import { Building2, Mail, Lock, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import api from '../services/api'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()

        setError('')
        setLoading(true)

        try {
            const response = await api.post('/api/auth/login', {
                email,
                password
            })

            localStorage.setItem('token', response.data.token)
            localStorage.setItem('email', response.data.email)
            localStorage.setItem('role', response.data.role)

            navigate('/user-dashboard')

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Login failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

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

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <div className="auth-input">
                        <Mail size={18} />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <label>Password</label>

                    <div className="auth-input">
                        <Lock size={18} />
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-options">
                        <label className="remember-label">
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <a href="#forgot-password">
                            Forgot Password?
                        </a>
                    </div>

                    {error && (
                        <p style={{ color: 'red' }}>
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                        {!loading && <ArrowRight size={18} />}
                    </button>

                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>

            </div>
        </div>
    )
}

export default Login
