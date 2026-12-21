
import { Link, useNavigate } from 'react-router-dom'
import {
    Building2,
    LayoutDashboard,
    FileText,
    Search,
    Landmark,
    User,
    LogOut,
    PlusCircle,
    Clock,
    CheckCircle2,
    Menu
} from 'lucide-react'
import './UserDashboard.css'

function UserDashboard() {

    const navigate = useNavigate()

    const email = localStorage.getItem('email') || 'Citizen'
    const userName = email.split('@')[0]

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('email')
        localStorage.removeItem('role')

        navigate('/login')
    }

    return (
        <div className="dashboard-page">

            {/* Sidebar */}
            <aside className="dashboard-sidebar">

                <Link to="/" className="dashboard-brand">
                    <Building2 size={28} />
                    <span>Civic<span>Ai</span></span>
                </Link>

                <div className="sidebar-menu">
                    <p className="sidebar-heading">MAIN MENU</p>

                    <Link to="/user-dashboard" className="sidebar-link active">
                        <LayoutDashboard size={19} />
                        Dashboard
                    </Link>

                    <Link to="/report-complaint" className="sidebar-link">
                        <PlusCircle size={19} />
                        Report Complaint
                    </Link>

                    <Link to="/track-complaint" className="sidebar-link">
                        <Search size={19} />
                        Track Complaint
                    </Link>

                    <Link to="/schemes" className="sidebar-link">
                        <Landmark size={19} />
                        Government Schemes
                    </Link>

                    <p className="sidebar-heading">ACCOUNT</p>

                    <Link to="/user-profile" className="sidebar-link">
                        <User size={19} />
                        My Profile
                    </Link>
                </div>

                <button className="sidebar-logout" onClick={handleLogout}>
                    <LogOut size={19} />
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <span className="dashboard-label">CITIZEN PORTAL</span>
                        <h2>My Dashboard</h2>
                    </div>

                    <div className="dashboard-user">
                        <div className="user-avatar">
                            {userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>{userName}</strong>
                            <small>Citizen</small>
                        </div>
                    </div>
                </header>

                <section className="dashboard-welcome">
                    <div>
                        <span>WELCOME TO CIVICAI</span>
                        <h1>Hello, {userName}!</h1>
                        <p>
                            Manage your civic complaints and explore
                            government assistance from one place.
                        </p>
                        <Link to="/report-complaint" className="dashboard-primary-btn">
                            <PlusCircle size={18} />
                            Report New Issue
                        </Link>
                    </div>

                    <Building2 size={100} />
                </section>

                {/* Statistics */}
                <section className="dashboard-stats">

                    <div className="dashboard-stat-card">
                        <div className="stat-icon blue">
                            <FileText size={23} />
                        </div>
                        <div>
                            <h3>--</h3>
                            <p>Total Complaints</p>
                        </div>
                    </div>

                    <div className="dashboard-stat-card">
                        <div className="stat-icon orange">
                            <Clock size={23} />
                        </div>
                        <div>
                            <h3>--</h3>
                            <p>Pending Complaints</p>
                        </div>
                    </div>

                    <div className="dashboard-stat-card">
                        <div className="stat-icon green">
                            <CheckCircle2 size={23} />
                        </div>
                        <div>
                            <h3>--</h3>
                            <p>Resolved Complaints</p>
                        </div>
                    </div>

                </section>

                {/* Quick Actions */}
                <section className="dashboard-quick-section">
                    <h2>Quick Actions</h2>

                    <div className="dashboard-actions">

                        <Link to="/report-complaint" className="dashboard-action-card">
                            <PlusCircle size={27} />
                            <h3>Report an Issue</h3>
                            <p>Submit a new civic complaint.</p>
                        </Link>

                        <Link to="/track-complaint" className="dashboard-action-card">
                            <Search size={27} />
                            <h3>Track Complaint</h3>
                            <p>Check your complaint progress.</p>
                        </Link>

                        <Link to="/schemes" className="dashboard-action-card">
                            <Landmark size={27} />
                            <h3>Explore Schemes</h3>
                            <p>Discover government assistance.</p>
                        </Link>

                    </div>
                </section>

                <section className="dashboard-info">
                    <h2>My Recent Complaints</h2>
                    <p>
                        Your submitted complaints will appear here.
                    </p>
                    <Link to="/track-complaint">
                        Track your complaints →
                    </Link>
                </section>

            </main>

        </div>
    )
}

export default UserDashboard
