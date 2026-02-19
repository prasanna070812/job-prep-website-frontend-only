import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase, Zap, Star, Users, ArrowRight, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <span className="badge">Fueling Your Future ⚡</span>
            <h1>Unlock Your <span className="gradient-text">Dream Career</span> with Ease</h1>
            <p>The ultimate platform for job seekers and career builders. Find jobs, prepare for interviews, and master DSA with our curated resources.</p>

            <div className="hero-search glass-panel">
              <div className="search-group">
                <Search size={20} className="icon" />
                <input type="text" placeholder="Job title, keywords..." />
              </div>
              <div className="search-group">
                <MapPin size={20} className="icon" />
                <input type="text" placeholder="Location" />
              </div>
              <button className="btn-primary">Search Jobs</button>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <h3>10k+</h3>
                <p>Jobs Listed</p>
              </div>
              <div className="stat">
                <h3>5k+</h3>
                <p>DSA Problems</p>
              </div>
              <div className="stat">
                <h3>200+</h3>
                <p>Companies</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-visual"
          >
            <div className="visual-container">
              {/* Floating Cards */}
              <div className="floating-card c1 glass-panel">
                <Briefcase className="icon" color="#10b981" />
                <div>
                  <h4>Software Engineer</h4>
                  <p>Google • $180k/yr</p>
                </div>
              </div>
              <div className="floating-card c2 glass-panel">
                <Zap className="icon" color="#f59e0b" />
                <div>
                  <h4>Weekly DSA Challenge</h4>
                  <p>342 participants</p>
                </div>
              </div>
              <div className="floating-card c3 glass-panel">
                <Users className="icon" color="#6366f1" />
                <div>
                  <h4>HR Round Prep</h4>
                  <p>50+ Common Questions</p>
                </div>
              </div>
              <div className="main-blob"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="features-section">
        <div className="container">
          <div data-section-title>
            <h2>Everything You Need to <span className="gradient-text">Succeed</span></h2>
            <p>From finding the job to nailing the final HR round.</p>
          </div>

          <div className="features-grid">
            {[
              { title: 'Job Portal', desc: 'Browse thousands of verified job listings from top tech companies.', icon: <Briefcase size={32} />, link: '/jobs', color: '#6366f1' },
              { title: 'Interview prep', desc: 'Dedicated resources for Aptitude, Technical, and HR rounds.', icon: <Star size={32} />, link: '/prep', color: '#10b981' },
              { title: 'Company Insights', desc: 'Get detailed hiring patterns and interview experiences.', icon: <Users size={32} />, link: '/companies', color: '#f43f5e' },
              { title: 'DSA Mastery', desc: 'Master data structures with our topic-wise curated problem sheets.', icon: <Code2 size={32} />, link: '/dsa', color: '#a855f7' }
            ].map((f, i) => (
              <Link key={i} to={f.link}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="glass-card feature-card"
                >
                  <div className="feature-icon" style={{ background: `${f.color}20`, color: f.color }}>
                    {f.icon}
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <span className="learn-more">Get Started <ArrowRight size={16} /></span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          padding: 8rem 0 4rem;
          overflow: hidden;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
        }
        .badge {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.9rem;
          display: inline-block;
          margin-bottom: 1.5rem;
        }
        .hero-content h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }
        .hero-content p {
          font-size: 1.2rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 600px;
        }
        .hero-search {
          display: flex;
          padding: 0.5rem;
          gap: 0.5rem;
          border-radius: 12px;
          margin-bottom: 3rem;
        }
        .search-group {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-right: 1px solid var(--glass-border);
        }
        .search-group:last-of-type {
          border-right: none;
        }
        .search-group input {
          background: transparent;
          border: none;
          color: white;
          width: 100%;
          font-size: 1rem;
          outline: none;
        }
        .hero-stats {
          display: flex;
          gap: 3rem;
        }
        .stat h3 {
          font-size: 2rem;
          color: var(--primary);
        }
        .stat p {
          font-size: 0.9rem;
          margin-bottom: 0;
        }

        .hero-visual {
          position: relative;
        }
        .visual-container {
          position: relative;
          height: 400px;
          width: 100%;
        }
        .main-blob {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 300px;
          height: 300px;
          background: linear-gradient(135deg, var(--primary), #a855f7);
          filter: blur(80px);
          opacity: 0.4;
          z-index: -1;
          animation: pulse 10s infinite alternate;
        }
        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(1); }
          100% { transform: translate(-50%, -50%) scale(1.5); }
        }

        .floating-card {
          position: absolute;
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          width: 260px;
          z-index: 2;
        }
        .floating-card h4 { font-size: 1rem; margin-bottom: 0.2rem; }
        .floating-card p { font-size: 0.85rem; color: var(--text-secondary); margin: 0; }
        .c1 { top: 0; right: 0; animation: float 6s infinite ease-in-out; }
        .c2 { top: 40%; left: -20px; animation: float 8s infinite ease-in-out reverse; }
        .c3 { bottom: 0; right: 20px; animation: float 7s infinite ease-in-out 1s; }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .feature-card {
          padding: 2.5rem;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .feature-icon {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .feature-card p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          flex: 1;
        }
        .learn-more {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: var(--primary);
        }

        @media (max-width: 992px) {
          .hero-grid { grid-template-columns: 1fr; text-align: center; }
          .hero-content { display: flex; flex-direction: column; align-items: center; }
          .hero-search { flex-direction: column; width: 100%; }
          .search-group { border-right: none; border-bottom: 1px solid var(--glass-border); }
          .hero-visual { display: none; }
        }
      `}</style>
    </div>
  );
};

export default Home;
