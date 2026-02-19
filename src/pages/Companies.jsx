import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Building2, Layout, ClipboardList, UserCheck, ChevronRight } from 'lucide-react';

const Companies = () => {
    const [selectedCompany, setSelectedCompany] = useState(null);

    const companies = [
        {
            id: 1,
            name: 'Google',
            role: 'Software Engineer',
            pattern: '5-6 Rounds (Technical + Googliness)',
            syllabus: 'DSA, System Design, LLD, Cultural Fit',
            eligibility: 'B.Tech/BE/M.Tech (Any branch), No Backlogs',
            salary: '30-60 LPA',
            color: '#4285F4'
        },
        {
            id: 2,
            name: 'Microsoft',
            role: 'SDE-1',
            pattern: 'Online Test + 3-4 Tech Rounds',
            syllabus: 'Arrays, Strings, Trees, OS, DBMS',
            eligibility: '7+ CGPA, CS/IT/ECE Preferred',
            salary: '25-45 LPA',
            color: '#00A4EF'
        },
        {
            id: 3,
            name: 'Amazon',
            role: 'SDE',
            pattern: 'OA (2 Problems) + 3 Tech (Leadership Principles)',
            syllabus: 'DSA, OOPs, 14 Leadership Principles',
            eligibility: 'B.Tech/M.Tech/MCA/MS',
            salary: '28-50 LPA',
            color: '#FF9900'
        },
        {
            id: 4,
            name: 'TCS',
            role: 'Ninja / Digital',
            pattern: 'TCS NQT (Aptitude + Coding) + TR + HR',
            syllabus: 'Quants, Logic, English, C/C++/Java',
            eligibility: '60% throughout in 10th, 12th, Graduation',
            salary: '3.3 - 7 LPA',
            color: '#1B1C1D'
        },
        {
            id: 5,
            name: 'Infosys',
            role: 'SE / Specialist Programmer',
            pattern: 'InfyTQ / HackWithInfy + Interview',
            syllabus: 'Python/Java, Hands-on Coding, DBMS',
            eligibility: '65% / 6 CGPA+, 2024/2025 Batch',
            salary: '3.6 - 9 LPA',
            color: '#007CC3'
        },
        {
            id: 6,
            name: 'Accenture',
            role: 'ASE / FADA',
            pattern: 'Cognitive + Technical + Coding + Communication',
            syllabus: 'MS Office, Networking, Pseudocode, Aptitude',
            eligibility: 'Any Graduation, No active backlogs',
            salary: '4.5 - 6.5 LPA',
            color: '#A100FF'
        }
    ];

    return (
        <div className="companies-page container">
            <div data-section-title>
                <h2>Company <span className="gradient-text">Hiring Process</span></h2>
                <p>Get the inside scoop on exam patterns, syllabus, and eligibility for top tech giants.</p>
            </div>

            <div className="companies-grid">
                {companies.map((comp) => (
                    <motion.div
                        key={comp.id}
                        whileHover={{ y: -10 }}
                        className="glass-card company-card"
                        onClick={() => setSelectedCompany(comp)}
                    >
                        <div className="card-top">
                            <div className="company-icon" style={{ background: comp.color }}>
                                {comp.name[0]}
                            </div>
                            <div>
                                <h3>{comp.name}</h3>
                                <p className="role-tag">{comp.role}</p>
                            </div>
                        </div>

                        <div className="card-body">
                            <div className="info-row">
                                <Layout size={16} />
                                <div>
                                    <strong>Pattern:</strong>
                                    <p>{comp.pattern}</p>
                                </div>
                            </div>
                            <div className="info-row">
                                <UserCheck size={16} />
                                <div>
                                    <strong>Salary:</strong>
                                    <p>{comp.salary}</p>
                                </div>
                            </div>
                        </div>

                        <button className="details-btn">
                            Full Syllabus & Details <ChevronRight size={16} />
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* Modal for detailed view */}
            {selectedCompany && (
                <div className="modal-overlay" onClick={() => setSelectedCompany(null)}>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="modal-content glass-panel"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <div className="company-info-large">
                                <div className="company-logo-large" style={{ background: selectedCompany.color }}>
                                    {selectedCompany.name[0]}
                                </div>
                                <div>
                                    <h2>{selectedCompany.name} Recruitment 2026</h2>
                                    <p>{selectedCompany.role} Role</p>
                                </div>
                            </div>
                            <button className="close-btn" onClick={() => setSelectedCompany(null)}>&times;</button>
                        </div>

                        <div className="modal-body">
                            <div className="detail-section">
                                <h3><ClipboardList className="section-icon" /> Exam Pattern</h3>
                                <div className="pattern-steps">
                                    {selectedCompany.pattern.split('+').map((step, i) => (
                                        <div key={i} className="step">
                                            <span className="step-num">{i + 1}</span>
                                            <p>{step.trim()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="detail-grid">
                                <div className="detail-section">
                                    <h3>Syllabus</h3>
                                    <div className="syllabus-tags">
                                        {selectedCompany.syllabus.split(',').map((tag, i) => (
                                            <span key={i} className="syllabus-tag">{tag.trim()}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="detail-section">
                                    <h3>Eligibility</h3>
                                    <p className="eligibility-text">{selectedCompany.eligibility}</p>
                                </div>
                            </div>

                            <div className="modal-actions">
                                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    Prepare for {selectedCompany.name}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}

            <style jsx>{`
        .companies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .company-card {
          padding: 2rem;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }

        .card-top {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }

        .company-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: 800;
          color: white;
        }

        .role-tag {
          color: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
        }

        .card-body {
          flex: 1;
        }

        .info-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .info-row svg {
          color: var(--text-secondary);
          margin-top: 3px;
        }

        .info-row strong {
          display: block;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .info-row p {
          color: var(--text-primary);
          font-size: 1rem;
          margin-top: 0.2rem;
        }

        .details-btn {
          margin-top: 1rem;
          background: transparent;
          color: var(--primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(2, 6, 23, 0.9);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 2rem;
        }

        .modal-content {
          width: 100%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          padding: 3rem;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 3rem;
        }

        .company-info-large {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .company-logo-large {
          width: 80px;
          height: 80px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: 800;
          color: white;
        }

        .close-btn {
          font-size: 2.5rem;
          background: transparent;
          color: var(--text-secondary);
          line-height: 1;
        }

        .detail-section {
          margin-bottom: 2.5rem;
        }

        .detail-section h3 {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          color: var(--primary);
        }

        .pattern-steps {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .step {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          padding: 1rem 1.5rem;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
        }

        .step-num {
          width: 32px;
          height: 32px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
        }

        .syllabus-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .syllabus-tag {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .eligibility-text {
          background: rgba(255, 255, 255, 0.03);
          padding: 1.5rem;
          border-radius: 12px;
          border-left: 4px solid var(--secondary);
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .detail-grid { grid-template-columns: 1fr; }
          .modal-content { padding: 1.5rem; }
          .company-info-large { gap: 1rem; }
          .company-logo-large { width: 50px; height: 50px; font-size: 1.5rem; }
        }
      `}</style>
        </div>
    );
};

export default Companies;
