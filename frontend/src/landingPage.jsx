import { useState } from "react";
import { 
  FiSearch, 
  FiStar, 
  FiTrendingUp, 
  FiThumbsUp,
  FiCheckCircle,
  FiMessageCircle,
  FiDollarSign,
  FiFileText,
  FiClock,
  FiShield,
  FiArrowRight,
  FiChevronRight,
  FiAward,
  FiUsers
} from "react-icons/fi";
import { 
  HiOutlineSparkles,
  HiOutlineChartBar,
  HiOutlineLightningBolt
} from "react-icons/hi";
import "./landingPage.css";

function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeToolTab, setActiveToolTab] = useState("trending");
  
  // Sample company rating state
  const [sampleRatings, setSampleRatings] = useState({
    invoiceAccuracy: 4,
    creditCycle: 3,
    disputeResolution: 5,
    communication: 4,
    operationalReliability: 5,
  });

  // Sample tools data
  const trendingTools = [
    { 
      name: "CargoWise", 
      category: "FMS", 
      votes: 1245, 
      trending: true,
      change: "+12%",
      description: "Comprehensive freight management system"
    },
    { 
      name: "Oracle TMS", 
      category: "TMS", 
      votes: 987, 
      trending: true,
      change: "+8%",
      description: "Enterprise transportation management"
    },
    { 
      name: "SAP TM", 
      category: "TMS", 
      votes: 856, 
      trending: true,
      change: "+15%",
      description: "SAP Transportation Management"
    },
  ];

  const popularTools = [
    { 
      name: "BluJay", 
      category: "Platform", 
      votes: 2103, 
      popular: true,
      description: "Logistics execution platform"
    },
    { 
      name: "Kuebix", 
      category: "TMS", 
      votes: 1789, 
      popular: true,
      description: "Cloud-based TMS solution"
    },
    { 
      name: "Transporeon", 
      category: "Platform", 
      votes: 1542, 
      popular: true,
      description: "Transport management platform"
    },
  ];

  const newTools = [
    { 
      name: "Flexe", 
      category: "WMS", 
      votes: 324, 
      new: true,
      description: "On-demand warehousing"
    },
    { 
      name: "Project44", 
      category: "Visibility", 
      votes: 287, 
      new: true,
      description: "Supply chain visibility platform"
    },
    { 
      name: "FourKites", 
      category: "Visibility", 
      votes: 412, 
      new: true,
      description: "Real-time tracking platform"
    },
  ];

  const features = [
    {
      icon: <FiStar />,
      title: "Rate Logistics Companies",
      description: "Evaluate partners based on real operational experiences including payment delays and communication issues."
    },
    {
      icon: <FiDollarSign />,
      title: "Evaluate Credit Cycles",
      description: "Track payment reliability and credit terms to make informed financial decisions."
    },
    {
      icon: <FiMessageCircle />,
      title: "Review Communication & Reliability",
      description: "Assess partner responsiveness and operational consistency."
    },
    {
      icon: <FiTrendingUp />,
      title: "Vote on TMS/FMS Tools",
      description: "Discover and upvote the most effective logistics technology solutions."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Search a Company",
      description: "Find logistics partners by name, location, or service type"
    },
    {
      number: "02",
      title: "Rate Using 5 Criteria",
      description: "Evaluate based on invoice accuracy, payment timeliness, dispute resolution, communication, and reliability"
    },
    {
      number: "03",
      title: "Publish & Compare",
      description: "Share your review and compare with industry benchmarks"
    }
  ];

  const testimonials = [
    {
      quote: "This platform helped us identify partners with reliable payment cycles, reducing our outstanding receivables by 40%.",
      author: "Sarah Chen",
      role: "CFO, Global Logistics Inc.",
      rating: 5
    },
    {
      quote: "The TMS voting system helped us choose the right technology stack, improving our operational efficiency by 25%.",
      author: "Marcus Rodriguez",
      role: "Operations Director, TransContinental",
      rating: 5
    },
    {
      quote: "Finally, a platform that addresses the real pain points in logistics partnerships. The rating criteria are spot on.",
      author: "Jessica Williams",
      role: "Supply Chain Manager, FastForward Logistics",
      rating: 4
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Search logic here
    console.log("Searching for:", searchQuery);
  };

  const handleVote = (toolName) => {
    // Voting logic here
    console.log("Voted for:", toolName);
  };

  return (
    <div className="landing-container">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <span className="logo-icon">🚢</span>
            <span className="logo-text">LogiRate</span>
          </div>
          <nav className="nav">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <a href="#tools" className="nav-link">Tools</a>
            <a href="#reviews" className="nav-link">Reviews</a>
          </nav>
          <div className="header-actions">
            <button className="btn btn-outline">Sign In</button>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Transparency in Logistics, 
            <span className="highlight"> Powered by Professionals</span>
          </h1>
          <p className="hero-subtitle">
            Rate logistics companies based on real operational issues and discover trending 
            TMS/FMS tools trusted by freight forwarders worldwide.
          </p>
          
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-input-container">
              <FiSearch className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search logistics company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-button">
                Search
              </button>
            </div>
          </form>

          <div className="hero-actions">
            <button className="btn btn-primary btn-large">
              <FiStar className="btn-icon" />
              Rate a Company
            </button>
            <button className="btn btn-secondary btn-large">
              <FiTrendingUp className="btn-icon" />
              Explore Tools
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Companies Rated</div>
            </div>
            <div className="stat">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Professional Reviews</div>
            </div>
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">TMS/FMS Tools</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card rating-demo">
            <div className="company-header">
              <div className="company-avatar">MF</div>
              <div className="company-info">
                <div className="company-name">Maritime Forwarders Inc.</div>
                <div className="company-rating">
                  <span className="stars">★★★★★</span>
                  <span className="rating-value">4.5</span>
                </div>
              </div>
            </div>
            <div className="rating-criteria">
              <div className="criterion">
                <span className="criterion-name">Invoice Accuracy</span>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={`star ${star <= sampleRatings.invoiceAccuracy ? 'active' : ''}`}>
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <div className="criterion">
                <span className="criterion-name">Payment Timeliness</span>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={`star ${star <= sampleRatings.creditCycle ? 'active' : ''}`}>
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">
            Make Informed Logistics Decisions
          </h2>
          <p className="section-subtitle">
            Evaluate partners and tools based on real-world experiences from freight forwarders like you.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rating Demo Section */}
      <section className="rating-demo-section">
        <div className="section-header">
          <h2 className="section-title">
            Rate Based on What Actually Matters
          </h2>
          <p className="section-subtitle">
            Our 5-point rating system focuses on the operational issues that impact your business daily.
          </p>
        </div>

        <div className="rating-demo-container">
          <div className="rating-criteria-card">
            <div className="criteria-list">
              <div className="criterion-item">
                <FiFileText className="criterion-icon" />
                <div className="criterion-details">
                  <h4>Invoice Accuracy</h4>
                  <p>Rate precision in billing and documentation</p>
                </div>
                <div className="rating-display">
                  <span className="stars">★★★★★</span>
                </div>
              </div>
              
              <div className="criterion-item">
                <FiDollarSign className="criterion-icon" />
                <div className="criterion-details">
                  <h4>Credit Cycle / Payment Timeliness</h4>
                  <p>Evaluate payment reliability and terms</p>
                </div>
                <div className="rating-display">
                  <span className="stars">★★★☆☆</span>
                </div>
              </div>
              
              <div className="criterion-item">
                <FiClock className="criterion-icon" />
                <div className="criterion-details">
                  <h4>Dispute Resolution Efficiency</h4>
                  <p>Assess speed and fairness in issue resolution</p>
                </div>
                <div className="rating-display">
                  <span className="stars">★★★★★</span>
                </div>
              </div>
              
              <div className="criterion-item">
                <FiMessageCircle className="criterion-icon" />
                <div className="criterion-details">
                  <h4>Communication Quality</h4>
                  <p>Rate responsiveness and clarity</p>
                </div>
                <div className="rating-display">
                  <span className="stars">★★★★☆</span>
                </div>
              </div>
              
              <div className="criterion-item">
                <FiShield className="criterion-icon" />
                <div className="criterion-details">
                  <h4>Operational Reliability</h4>
                  <p>Evaluate consistency in service delivery</p>
                </div>
                <div className="rating-display">
                  <span className="stars">★★★★★</span>
                </div>
              </div>
            </div>
            
            <div className="overall-rating-card">
              <div className="overall-score">
                <div className="score-value">4.3</div>
                <div className="score-label">Overall Rating</div>
              </div>
              <div className="score-stars">
                <span className="stars">★★★★☆</span>
              </div>
              <p className="score-description">
                Based on 247 professional reviews
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Tools Section */}
      <section id="tools" className="tools-section">
        <div className="section-header">
          <h2 className="section-title">
            Discover Trending TMS/FMS Tools
          </h2>
          <p className="section-subtitle">
            Vote on the tools you use and see what's trending in the logistics technology space.
          </p>
        </div>

        <div className="tools-tabs">
          <button 
            className={`tab ${activeToolTab === 'trending' ? 'active' : ''}`}
            onClick={() => setActiveToolTab('trending')}
          >
            <HiOutlineSparkles className="tab-icon" />
            Trending This Week
          </button>
          <button 
            className={`tab ${activeToolTab === 'popular' ? 'active' : ''}`}
            onClick={() => setActiveToolTab('popular')}
          >
            <FiAward className="tab-icon" />
            Most Popular
          </button>
          <button 
            className={`tab ${activeToolTab === 'new' ? 'active' : ''}`}
            onClick={() => setActiveToolTab('new')}
          >
            <HiOutlineLightningBolt className="tab-icon" />
            New & Rising
          </button>
        </div>

        <div className="tools-grid">
          {(activeToolTab === 'trending' ? trendingTools : 
            activeToolTab === 'popular' ? popularTools : newTools).map((tool, index) => (
            <div key={index} className="tool-card">
              <div className="tool-header">
                <div className="tool-badge">{tool.category}</div>
                {tool.trending && (
                  <div className="trending-badge">
                    <FiTrendingUp />
                    <span>{tool.change}</span>
                  </div>
                )}
                {tool.new && (
                  <div className="new-badge">New</div>
                )}
              </div>
              
              <h3 className="tool-name">{tool.name}</h3>
              <p className="tool-description">{tool.description}</p>
              
              <div className="tool-footer">
                <button 
                  className="vote-button"
                  onClick={() => handleVote(tool.name)}
                >
                  <FiThumbsUp className="vote-icon" />
                  <span>{tool.votes.toLocaleString()} votes</span>
                </button>
                <button className="view-button">
                  View Details
                  <FiChevronRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="section-header">
          <h2 className="section-title">
            How LogiRate Works
          </h2>
          <p className="section-subtitle">
            Three simple steps to better logistics partnerships
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              <div className="step-icon">
                {index === 0 && <FiSearch />}
                {index === 1 && <FiStar />}
                {index === 2 && <HiOutlineChartBar />}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">
            Trusted by Logistics Professionals
          </h2>
          <p className="section-subtitle">
            See what industry leaders are saying about LogiRate
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="star-icon filled" />
                  ))}
                  {[...Array(5 - testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="star-icon" />
                  ))}
                </div>
                <HiOutlineSparkles className="quote-icon" />
              </div>
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <div className="author-name">{testimonial.author}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
                <div className="author-avatar">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">
            Ready to Make Smarter Logistics Decisions?
          </h2>
          <p className="cta-subtitle">
            Join thousands of freight forwarders who are already using LogiRate to evaluate partners and discover tools.
          </p>
          <div className="cta-actions">
            <button className="btn btn-primary btn-xl">
              <FiUsers className="btn-icon" />
              Start Rating Companies
            </button>
            <button className="btn btn-outline btn-xl">
              Explore All Tools
            </button>
          </div>
          <p className="cta-note">
            No credit card required • Free forever for basic features
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon">🚢</span>
              <span className="logo-text">LogiRate</span>
            </div>
            <p className="footer-tagline">
              Transparency in logistics, powered by professionals.
            </p>
            <div className="copyright">
              © 2024 LogiRate. All rights reserved.
            </div>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4 className="link-group-title">Product</h4>
              <a href="#" className="footer-link">Features</a>
              <a href="#" className="footer-link">How It Works</a>
              <a href="#" className="footer-link">Pricing</a>
              <a href="#" className="footer-link">Tools Directory</a>
            </div>
            <div className="link-group">
              <h4 className="link-group-title">Company</h4>
              <a href="#" className="footer-link">About</a>
              <a href="#" className="footer-link">Careers</a>
              <a href="#" className="footer-link">Blog</a>
              <a href="#" className="footer-link">Contact</a>
            </div>
            <div className="link-group">
              <h4 className="link-group-title">Legal</h4>
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Terms of Service</a>
              <a href="#" className="footer-link">Cookie Policy</a>
              <a href="#" className="footer-link">GDPR</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;