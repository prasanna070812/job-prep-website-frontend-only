import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, Brain, Code, UserCheck, ChevronDown, CheckCircle, Lock } from 'lucide-react';

const Preparation = () => {
    const [activeTab, setActiveTab] = useState('aptitude');

    const content = {
        aptitude: {
            title: 'Aptitude Preparation',
            topics: [
                { name: 'Quantitative Aptitude', items: ['Number Systems', 'Percentages', 'Profit & Loss', 'Time & Work', 'Probability'] },
                { name: 'Logical Reasoning', items: ['Syllogism', 'Blood Relations', 'Seating Arrangement', 'Clocks & Calendars'] },
                { name: 'Verbal Ability', items: ['Reading Comprehension', 'Sentence Correction', 'Synonyms & Antonyms'] }
            ]
        },
        technical: {
            title: 'Technical Preparation',
            topics: [
                { name: 'Core Subjects', items: ['Operating Systems', 'DBMS', 'Computer Networks', 'Object Oriented Programming'] },
                { name: 'System Design', items: ['Scalability', 'Load Balancers', 'Caching', 'Database Sharding'] },
                { name: 'Languages', items: ['Java', 'C++', 'Python', 'JavaScript'] }
            ]
        },
        hr: {
            title: 'HR Interview Preparation',
            topics: [
                { name: 'Common Questions', items: ['Tell me about yourself', 'Why should we hire you?', 'Strength & Weaknesses', 'Where do you see yourself in 5 years?'] },
                { name: 'Behavioral Prep', items: ['STAR Method', 'Handling Conflicts', 'Leadership Examples', 'Project Deep Dive'] }
            ]
        }
    };

    return (
        <div className="prep-page container">
            <div data-section-title>
                <h2>Preparation <span className="gradient-text">Mastery</span></h2>
                <p>Expertly curated notes and practice problems for every stage of your interview.</p>
            </div>

            <div className="prep-tabs">
                <button
                    className={`tab-btn ${activeTab === 'aptitude' ? 'active' : ''}`}
                    onClick={() => setActiveTab('aptitude')}
                >
                    <Brain size={20} /> Aptitude
                </button>
                <button
                    className={`tab-btn ${activeTab === 'technical' ? 'active' : ''}`}
                    onClick={() => setActiveTab('technical')}
                >
                    <Code size={20} /> Technical
                </button>
                <button
                    className={`tab-btn ${activeTab === 'hr' ? 'active' : ''}`}
                    onClick={() => setActiveTab('hr')}
                >
                    <UserCheck size={20} /> HR Round
                </button>
            </div>

            <div className="prep-content">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="content-grid">
                            <div className="main-resources">
                                <h3>{content[activeTab].title} - Detailed Notes</h3>
                                <div className="topic-list">
                                    {content[activeTab].topics.map((topic, i) => (
                                        <div key={i} className="topic-group glass-panel">
                                            <div className="group-header">
                                                <h4>{topic.name}</h4>
                                                <span className="count">{topic.items.length} Modules</span>
                                            </div>
                                            <div className="items-grid">
                                                {topic.items.map((item, j) => (
                                                    <div key={j} className="prep-item">
                                                        <div className="item-info">
                                                            <Book size={16} className="icon" />
                                                            <span>{item}</span>
                                                        </div>
                                                        <button className="view-btn">Read Notes</button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <aside className="practice-sidebar">
                                <div className="glass-panel sidebar-box">
                                    <h3>Practice Problems</h3>
                                    <p>Test your knowledge with these quizzes.</p>
                                    <div className="quiz-list">
                                        <div className="quiz-card">
                                            <div className="quiz-icon"><CheckCircle size={18} /></div>
                                            <div className="quiz-text">
                                                <h5>Daily Quiz - {activeTab.toUpperCase()}</h5>
                                                <p>15 Questions • 20 Mins</p>
                                            </div>
                                        </div>
                                        <div className="quiz-card locked">
                                            <div className="quiz-icon"><Lock size={18} /></div>
                                            <div className="quiz-text">
                                                <h5>Mock Interview Set 1</h5>
                                                <p>Unlock with Premium</p>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="btn-primary" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center' }}>
                                        Standard Test
                                    </button>
                                </div>

                                <div className="premium-promo glass-panel">
                                    <span className="promo-badge">PRO</span>
                                    <h3>Get Hired Faster</h3>
                                    <p>Access unlimited mock tests and expert-reviewed resume templates.</p>
                                    <button className="upgrade-btn">Upgrade Now</button>
                                </div>
                            </aside>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <style jsx>{`
        .prep-tabs {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .tab-btn {
          background: var(--bg-accent);
          color: var(--text-secondary);
          padding: 1rem 2rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-weight: 600;
          font-size: 1.1rem;
          border: 1px solid var(--glass-border);
        }

        .tab-btn:hover {
          color: white;
          background: rgba(99, 102, 241, 0.2);
        }

        .tab-btn.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 2.5rem;
        }

        .main-resources h3 {
          font-size: 1.8rem;
          margin-bottom: 2rem;
        }

        .topic-group {
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .group-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 1rem;
        }

        .group-header h4 {
          font-size: 1.25rem;
          color: var(--primary);
        }

        .count {
          color: var(--text-secondary);
          font-size: 0.85rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
        }

        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        .prep-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255, 255, 255, 0.02);
          padding: 1rem;
          border-radius: 10px;
          border: 1px solid var(--glass-border);
        }

        .item-info {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-weight: 500;
        }

        .item-info .icon {
          color: var(--secondary);
        }

        .view-btn {
          font-size: 0.8rem;
          color: var(--text-secondary);
          background: transparent;
          text-decoration: underline;
        }

        .view-btn:hover {
          color: var(--primary);
        }

        .sidebar-box {
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .sidebar-box h3 {
          font-size: 1.3rem;
          margin-bottom: 0.5rem;
        }

        .sidebar-box p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .quiz-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          margin-bottom: 1rem;
          cursor: pointer;
          transition: var(--transition);
        }

        .quiz-card:hover:not(.locked) {
          background: rgba(255, 255, 255, 0.08);
          transform: translateX(5px);
        }

        .quiz-card.locked {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .quiz-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(16, 185, 129, 0.1);
          color: var(--secondary);
        }

        .locked .quiz-icon {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
        }

        .quiz-text h5 {
          margin-bottom: 0.2rem;
        }

        .quiz-text p {
          margin-bottom: 0;
          font-size: 0.8rem;
        }

        .premium-promo {
          padding: 2rem;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2));
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .promo-badge {
          position: absolute;
          top: 10px;
          right: -20px;
          background: #fbbf24;
          color: #000;
          padding: 2px 25px;
          transform: rotate(45deg);
          font-size: 0.7rem;
          font-weight: 800;
        }

        .upgrade-btn {
          margin-top: 1.5rem;
          padding: 0.8rem 1.5rem;
          background: white;
          color: black;
          font-weight: 700;
          border-radius: 8px;
        }

        @media (max-width: 992px) {
          .content-grid { grid-template-columns: 1fr; }
          .prep-tabs { flex-wrap: wrap; }
          .tab-btn { flex: 1; min-width: 150px; justify-content: center; }
        }
      `}</style>
        </div>
    );
};

export default Preparation;
