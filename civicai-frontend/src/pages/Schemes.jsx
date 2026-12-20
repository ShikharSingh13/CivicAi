
import { Link } from 'react-router-dom'
import {
  Building2,
  GraduationCap,
  HeartPulse,
  Home,
  BriefcaseBusiness,
  Users,
  ArrowRight,
  Search
} from 'lucide-react'

const schemes = [
  {
    title: 'PM Awas Yojana',
    category: 'Housing',
    description: 'Government housing assistance for eligible families.',
    icon: Home,
    color: 'blue'
  },
  {
    title: 'Ayushman Bharat',
    category: 'Healthcare',
    description: 'Health coverage support for eligible beneficiaries.',
    icon: HeartPulse,
    color: 'green'
  },
  {
    title: 'PM-KISAN',
    category: 'Agriculture',
    description: 'Financial assistance for eligible farmer families.',
    icon: Users,
    color: 'orange'
  },
  {
    title: 'Scholarship Schemes',
    category: 'Education',
    description: 'Financial support opportunities for eligible students.',
    icon: GraduationCap,
    color: 'purple'
  },
  {
    title: 'Skill India',
    category: 'Employment',
    description: 'Skill development and training opportunities.',
    icon: BriefcaseBusiness,
    color: 'blue'
  },
  {
    title: 'Government Welfare Schemes',
    category: 'Social Welfare',
    description: 'Explore government support programmes for citizens.',
    icon: Building2,
    color: 'green'
  }
]

function Schemes() {
  return (
    <div className="schemes-page">

      <nav className="schemes-navbar">
        <div className="container schemes-nav-inner">
          <Link to="/" className="brand">
            <span className="brand-icon">
              <Building2 size={25} />
            </span>
            <span>Civic<span className="brand-highlight">Ai</span></span>
          </Link>

          <div className="schemes-nav-links">
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">
              Get Started <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      <section className="schemes-hero">
        <div className="container">
          <span className="section-label">GOVERNMENT ASSISTANCE</span>
          <h1>Discover Government <span>Schemes</span></h1>
          <p>
            Explore government programmes, understand eligibility
            and find information about benefits and required documents.
          </p>
        </div>
      </section>

      <section className="schemes-content section-padding">
        <div className="container">

          <div className="schemes-heading">
            <div>
              <h2>Explore Schemes</h2>
              <p>Find assistance programmes by category.</p>
            </div>

            <div className="schemes-search">
              <Search size={19} />
              <input
                type="search"
                placeholder="Search schemes..."
                aria-label="Search schemes"
              />
            </div>
          </div>

          <div className="schemes-grid">
            {schemes.map((scheme, index) => {
              const Icon = scheme.icon

              return (
                <article className="scheme-item" key={index}>
                  <div className={`scheme-item-icon ${scheme.color}`}>
                    <Icon size={27} />
                  </div>

                  <span className="scheme-category">
                    {scheme.category}
                  </span>

                  <h3>{scheme.title}</h3>
                  <p>{scheme.description}</p>

                  <a href="#scheme-information" className="scheme-more">
                    Learn More <ArrowRight size={17} />
                  </a>
                </article>
              )
            })}
          </div>

          <div className="scheme-disclaimer">
            <p>
              <strong>Note:</strong> Scheme information shown here is
              illustrative. Eligibility, benefits and application details
              must be verified from the relevant official government portal.
            </p>
          </div>

        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-bottom">
          <span>© 2026 CivicAi. All rights reserved.</span>
          <Link to="/" className="back-home">Back to Home</Link>
        </div>
      </footer>

    </div>
  )
}

export default Schemes
