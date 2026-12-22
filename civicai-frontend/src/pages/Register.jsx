
import { Link, useNavigate } from 'react-router-dom'
import {
    Building2,
    User,
    Mail,
    Phone,
    Lock,
    ArrowRight
} from 'lucide-react'
import { useState } from 'react'
import api from '../services/api'

function Register() {
    const navigate = useNavigate()

    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [mobile, setMobile] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const handleRegister = async (e) => {
        e.preventDefault()

        setError('')
        setSuccess('')

        if (password !== confirmPassword) {
            setError('Passwords do not match!')
            return
        }

        if (mobile.length !== 10 || !/^\d{10}$/.test(mobile)) {
            setError('Please enter a valid 10-digit mobile number.')
            return
        }

        setLoading(true)

        try {
            const response = await api.post('/api/auth/register', {
                fullName,
                email,
                mobile,
                password
            })

            setSuccess(
                response.data.message || 'Registration successful!'
            )

            setTimeout(() => {
                navigate('/login')
            }, 1500)

        } catch (error) {
            const message = error.response?.data?.message

            setError(
                message || 'Registration failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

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

                <form onSubmit={handleRegister}>

                    <label>Full Name</label>
                    <div className="auth-input">
                        <User size={18} />
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>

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

                    <label>Mobile Number</label>
                    <div className="auth-input">
                        <Phone size={18} />
                        <input
                            type="tel"
                            placeholder="Enter your mobile number"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            maxLength={10}
                            required
                        />
                    </div>

                    <label>Password</label>
                    <div className="auth-input">
                        <Lock size={18} />
                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={8}
                            required
                        />
                    </div>

                    <label>Confirm Password</label>
                    <div className="auth-input">
                        <Lock size={18} />
                        <input
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            minLength={8}
                            required
                        />
                    </div>

                    {error && (
                        <p style={{ color: 'red', marginTop: '12px' }}>
                            {error}
                        </p>
                    )}

                    {success && (
                        <p style={{ color: 'green', marginTop: '12px' }}>
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                        {!loading && <ArrowRight size={18} />}
                    </button>

                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>

            </div>
        </div>
    )
}

export default Register
