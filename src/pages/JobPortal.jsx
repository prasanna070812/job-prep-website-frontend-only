import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase, DollarSign, Clock, Filter, ChevronRight } from 'lucide-react';

const JobPortal = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const jobs = [
        { id: 1, title: 'Senior Software Engineer', company: 'Google', location: 'Mountain View, CA', salary: '$180k - $240k', type: 'Full-time', posted: '2 days ago', logo: 'G' },
        { id: 2, title: 'Frontend Developer', company: 'Meta', location: 'Remote', salary: '$150k - $200k', type: 'Full-time', posted: '5 hours ago', logo: 'M' },
        { id: 3, title: 'Full Stack Engineer', company: 'Amazon', location: 'Seattle, WA', salary: '$160k - $210k', type: 'Contract', posted: '1 day ago', logo: 'A' },
        { id: 4, title: 'Product Designer', company: 'Airbnb', location: 'San Francisco, CA', salary: '$140k - $190k', type: 'Full-time', posted: '3 days ago', logo: 'B' },
        { id: 5, title: 'Backend Developer', company: 'Netflix', location: 'Los Gatos, CA', salary: '$200k - $300k', type: 'Full-time', posted: '1 week ago', logo: 'N' },
        { id: 6, title: 'Data Scientist', company: 'Microsoft', location: 'Redmond, WA', salary: '$155k - $195k', type: 'Full-time', posted: '4 days ago', logo: 'S' },
    ];

    return (
        <div className="job-portal container">
            <div data-section-title>
                <h2>Find Your Next <span className="gradient-text">Adventure</span></h2>
                <p>Browse through thousands of high-paying jobs from world-class companies.</p>
            </div>

            <div className="portal-layout">
                {/* Sidebar Filters */}
                <aside className="filters-sidebar">
                    <div className="glass-panel filter-box">
                        <div className="filter-header">
                            <h3><Filter size={18} /> Filters</h3>
                            <button className="reset-btn">Reset</button>
                        </div>

                        <div className="filter-section">
                            <h4>Job Type</h4>
                            <div className="checkbox-group">
                                <label><input type="checkbox" defaultChecked /> Full-time</label>
                                <label><input type="checkbox" /> Contract</label>
                                <label><input type="checkbox" /> Internship</label>
                                <label><input type="checkbox" /> Remote</label>
                            </div>
                        </div>

                        <div className="filter-section">
                            <h4>Salary Range</h4>
                            <input type="range" className="salary-range" />
                            <div className="range-labels">
                                <span>$50k</span>
                                <span>$300k+</span>
                            </div>
                        </div>

                        <div className="filter-section">
                            <h4>Experience Level</h4>
                            <select className="filter-select">
                                <option>Entry Level</option>
                                <option>Intermediate</option>
                                <option>Senior</option>
                                <option>Expert</option>
                            </select>
                        </div>
                    </div>
                </aside>

                {/* Job Listings */}
                <div className="job-listings">
                    <div className="search-bar glass-panel">
                        <Search size={20} className="icon" />
                        <input
                            type="text"
                            placeholder="Search by job title, company or keywords..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="jobs-grid">
                        {jobs.map((job) => (
                            <motion.div
                                key={job.id}
                                whileHover={{ scale: 1.01 }}
                                className="glass-card job-card"
                            >
                                <div className="job-header">
                                    <div className="company-logo">{job.logo}</div>
                                    <div className="job-info">
                                        <h3>{job.title}</h3>
                                        <p className="company-name">{job.company}</p>
                                    </div>
                                    <button className="apply-btn">Apply Now</button>
                                </div>

                                <div className="job-details">
                                    <div className="detail"><MapPin size={16} /> {job.location}</div>
                                    <div className="detail"><DollarSign size={16} /> {job.salary}</div>
                                    <div className="detail"><Briefcase size={16} /> {job.type}</div>
                                    <div className="detail"><Clock size={16} /> {job.posted}</div>
                                </div>

                                <div className="job-tags">
                                    <span className="tag">React</span>
                                    <span className="tag">Node.js</span>
                                    <span className="tag">AWS</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <button className="load-more-btn">
                        View More Jobs <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            <style jsx>{`
        .portal-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 2rem;
          margin-top: 2rem;
        }

        .filter-box {
          padding: 1.5rem;
          position: sticky;
          top: 100px;
        }

        .filter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .reset-btn {
          background: transparent;
          color: var(--primary);
          font-size: 0.9rem;
          font-weight: 600;
        }

        .filter-section {
          margin-bottom: 2rem;
        }

        .filter-section h4 {
          font-size: 1rem;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .checkbox-group label {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
          cursor: pointer;
        }

        .filter-select {
          width: 100%;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          color: white;
          outline: none;
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          margin-bottom: 2rem;
        }

        .search-bar input {
          background: transparent;
          border: none;
          color: white;
          font-size: 1.1rem;
          width: 100%;
          outline: none;
        }

        .job-card {
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .job-header {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .company-logo {
          width: 50px;
          height: 50px;
          background: var(--primary);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.5rem;
        }

        .job-info {
          flex: 1;
        }

        .job-info h3 {
          font-size: 1.25rem;
          margin-bottom: 0.2rem;
        }

        .company-name {
          color: var(--primary);
          font-weight: 600;
        }

        .apply-btn {
          background: var(--primary);
          color: white;
          padding: 0.6rem 1.2rem;
          border-radius: 8px;
          font-weight: 600;
        }

        .job-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .detail {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .job-tags {
          display: flex;
          gap: 0.75rem;
        }

        .tag {
          background: rgba(255, 255, 255, 0.05);
          padding: 0.3rem 0.8rem;
          border-radius: 6px;
          font-size: 0.8rem;
          color: var(--text-secondary);
          border: 1px solid var(--glass-border);
        }

        .load-more-btn {
          width: 100%;
          padding: 1rem;
          background: transparent;
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .load-more-btn:hover {
          background: var(--glass-border);
          color: white;
        }

        @media (max-width: 992px) {
          .portal-layout { grid-template-columns: 1fr; }
          .filters-sidebar { display: none; }
        }
      `}</style>
        </div>
    );
};

export default JobPortal;
