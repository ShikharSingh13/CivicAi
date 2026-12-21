
import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  FileText,
  Clock,
  CheckCircle2,
  Building2,
  MessageSquare,
  Search,
  Users,
  Lightbulb,
  Menu
} from 'lucide-react'

import './App.css'

import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Schemes from './pages/Schemes'
import ReportComplaint from './pages/ReportComplaint'
import ComplaintTracking from './pages/ComplaintTracking'
import BackendTest from './pages/BackendTest'
import UserDashboard from './pages/UserDashboard'

function Home() {
  return (
    <div className="civic-app">

      {/* Navbar */}
      <header className="site-header">
        <nav className="container nav-wrapper">
          <a href="#home" className="brand">
            <span className="brand-icon">
              <Building2 size={25} />
            </span>
            <span>Civic<span className="brand-highlight">Ai</span></span>
          </a>

          <div className="nav-links">
            <a href="#home" >Home</a>
            <a href="#services">Services</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About Us</a>
            <a href="/track-complaint">Track Complaint</a>
          </div>

          <div className="nav-actions">
            <a href="/login" className="login-link">Login</a>
            <a href="/register" className="nav-register">
              Get Started <ArrowRight size={16} />
            </a>
          </div>

          <a href="#services" className="mobile-menu" aria-label="Go to services">
            <Menu size={25} />
          </a>
        </nav>
      </header>

      <main>

        {/* Hero Section */}
        <section className="hero-section" id="home">
          <div className="container hero-grid">

            <div className="hero-content">
              <div className="hero-tag">
                <span className="tag-dot"></span>
                SMARTER GOVERNANCE. BETTER LIVING.
              </div>

              <h1>
                Your Voice.
                <br />
                Your City.
                <br />
                <span>A Better Tomorrow.</span>
              </h1>

              <p>
                One platform to report civic problems, track your complaints
                and discover government schemes. Let's make our communities
                better together.
              </p>

              <div className="hero-buttons">
                <a href="/register" className="primary-btn">
                  Get Started <ArrowRight size={18} />
                </a>
                <a href="#services" className="secondary-btn">
                  Explore Services
                </a>
              </div>

              <div className="hero-trust">
                <ShieldCheck size={19} />
                <span>Designed to make citizen services simpler and accessible.</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-glow"></div>

              <div className="city-card">
                <div className="city-top">
                  <div>
                    <span className="small-label">CIVICAI PLATFORM</span>
                    <h3>Building Better Communities</h3>
                  </div>
                  <span className="live-indicator"></span>
                </div>

                <div className="city-illustration">
                  <div className="sun"></div>
                  <div className="cloud cloud-one"></div>
                  <div className="cloud cloud-two"></div>

                  <div className="building building-one">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="building building-two">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="building building-three">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="building building-four">
                    <span></span><span></span><span></span>
                  </div>

                  <div className="city-road"></div>
                  <div className="road-line"></div>
                  <div className="tree tree-one">🌳</div>
                  <div className="tree tree-two">🌳</div>
                  <div className="car">🚙</div>
                </div>

                <div className="city-bottom">
                  <div className="mini-feature">
                    <span className="mini-icon blue"><MessageSquare size={17} /></span>
                    <div>
                      <strong>Report Issues</strong>
                      <small>Raise a complaint</small>
                    </div>
                  </div>
                  <div className="mini-feature">
                    <span className="mini-icon green"><FileText size={17} /></span>
                    <div>
                      <strong>Find Schemes</strong>
                      <small>Explore assistance</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="floating-card floating-top">
                <span className="floating-icon"><CheckCircle2 size={21} /></span>
                <div>
                  <strong>Stay Informed</strong>
                  <small>Track your requests</small>
                </div>
              </div>

              <div className="floating-card floating-bottom">
                <span className="floating-icon location-icon"><MapPin size={21} /></span>
                <div>
                  <strong>Citizen First</strong>
                  <small>Your community matters</small>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Trust Strip */}
        <section className="trust-strip">
          <div className="container trust-content">
            <div><ShieldCheck size={21} /><span>Citizen Focused</span></div>
            <div><Clock size={21} /><span>Easy Tracking</span></div>
            <div><Users size={21} /><span>Community Driven</span></div>
            <div><Lightbulb size={21} /><span>AI Assisted Services</span></div>
          </div>
        </section>

        {/* Services */}
        <section className="services-section section-padding" id="services">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">WHAT WE OFFER</span>
              <h2>Services Designed Around <span>You.</span></h2>
              <p>
                Access essential civic services and government information
                from one simple platform.
              </p>
            </div>

            <div className="service-grid">
              <div className="service-card complaint-card">
                <div className="service-icon complaint-icon">
                  <MessageSquare size={28} />
                </div>
                <span className="service-number">01 / CIVIC SERVICES</span>
                <h3>Report Civic Issues</h3>
                <p>
                  Facing garbage problems, damaged roads, water leakage
                  or streetlight issues? Report them and keep track of progress.
                </p>
                <ul>
                  <li><CheckCircle2 size={17} /> Submit complaints easily</li>
                  <li><CheckCircle2 size={17} /> Attach photos and location</li>
                  <li><CheckCircle2 size={17} /> Track complaint status</li>
                </ul>
                <a href="/register" className="service-link">
                  Report an Issue <ArrowRight size={18} />
                </a>
              </div>

              <div className="service-card scheme-card">
                <div className="service-icon scheme-icon">
                  <Building2 size={28} />
                </div>
                <span className="service-number">02 / GOVERNMENT SUPPORT</span>
                <h3>Discover Government Schemes</h3>
                <p>
                  Find useful government assistance programmes and understand
                  their eligibility, documents and application process.
                </p>
                <ul>
                  <li><CheckCircle2 size={17} /> Explore available schemes</li>
                  <li><CheckCircle2 size={17} /> Understand eligibility</li>
                  <li><CheckCircle2 size={17} /> Know required documents</li>
                </ul>
                <a href="/schemes" className="service-link">
                  Explore Schemes <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="process-section section-padding" id="how-it-works">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">SIMPLE PROCESS</span>
              <h2>How CivicAi <span>Works</span></h2>
              <p>Getting help and making a difference is just a few steps away.</p>
            </div>

            <div className="process-grid">
              <div className="process-item">
                <div className="process-icon"><Users size={26} /></div>
                <span className="step-number">STEP 01</span>
                <h3>Create Your Account</h3>
                <p>Register on CivicAi to access citizen services.</p>
              </div>

              <div className="process-item">
                <div className="process-icon"><FileText size={26} /></div>
                <span className="step-number">STEP 02</span>
                <h3>Submit Your Request</h3>
                <p>Report an issue or explore government assistance.</p>
              </div>

              <div className="process-item">
                <div className="process-icon"><Search size={26} /></div>
                <span className="step-number">STEP 03</span>
                <h3>Track & Get Information</h3>
                <p>Follow complaint progress and access useful information.</p>
              </div>

              <div className="process-item">
                <div className="process-icon"><CheckCircle2 size={26} /></div>
                <span className="step-number">STEP 04</span>
                <h3>Make a Difference</h3>
                <p>Stay informed and contribute to a better community.</p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="about-section section-padding" id="about">
          <div className="container about-wrapper">
            <div className="about-visual">
              <div className="about-circle">
                <Building2 size={76} />
                <span>Better Cities</span>
                <strong>Start With Us.</strong>
              </div>
              <div className="about-small-card">
                <ShieldCheck size={22} />
                <span>People First Approach</span>
              </div>
            </div>

            <div className="about-content">
              <span className="section-label">ABOUT CIVICAI</span>
              <h2>Technology That Brings Citizens <span>Closer to Solutions.</span></h2>
              <p>
                CivicAi aims to make public services easier to access.
                We bring civic complaint management and government scheme
                information together so citizens can take informed action.
              </p>
              <p>
                Our vision is to encourage transparency, accessibility
                and stronger connections between citizens and public services.
              </p>
              <a href="/register" className="primary-btn">
                Join CivicAi <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container cta-content">
            <div>
              <span>YOUR COMMUNITY. YOUR VOICE.</span>
              <h2>Let's Build a Better Tomorrow Together.</h2>
              <p>Join CivicAi and take the first step towards positive change.</p>
            </div>
            <a href="/register" className="cta-button">
              Get Started <ArrowRight size={18} />
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand footer-logo">
              <span className="brand-icon"><Building2 size={23} /></span>
              <span>Civic<span className="brand-highlight">Ai</span></span>
            </a>
            <p>
              Making civic services simpler and government information
              more accessible for everyone.
            </p>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-column">
            <h4>Our Services</h4>
            <a href="/register">Report an Issue</a>
            <a href="/schemes">Government Schemes</a>
            <a href="/login">Track Complaints</a>
          </div>

          <div className="footer-column">
            <h4>Get Started</h4>
            <a href="/register">Create Account</a>
            <a href="/login">Citizen Login</a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 CivicAi. All rights reserved.</span>
          <span>Built for citizens. Powered by technology.</span>
        </div>
      </footer>

    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/schemes" element={<Schemes />} />
      <Route path="/report-complaint" element={<ReportComplaint />} />
      <Route path="/track-complaint" element={<ComplaintTracking />} />
      <Route path="/backend-test" element={<BackendTest />} />
      <Route path="/user-dashboard" element={<UserDashboard />} />
    </Routes>
  )
}

export default App
