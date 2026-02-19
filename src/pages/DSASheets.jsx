import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink, Circle, CheckCircle2, Trophy, Flame } from 'lucide-react';

const DSASheets = () => {
    const [completedProblems, setCompletedProblems] = useState([]);

    const toggleProblem = (id) => {
        if (completedProblems.includes(id)) {
            setCompletedProblems(completedProblems.filter(p => p !== id));
        } else {
            setCompletedProblems([...completedProblems, id]);
        }
    };

    const dsaSheets = [
        {
            topic: 'Arrays',
            problems: [
                { id: 'a1', title: 'Reverse the array', difficulty: 'Easy', link: '#' },
                { id: 'a2', title: 'Find minimum and maximum element', difficulty: 'Easy', link: '#' },
                { id: 'a3', title: "Kth max and min element of an array", difficulty: 'Medium', link: '#' },
                { id: 'a4', title: "Sort an array of 0s, 1s and 2s", difficulty: 'Easy', link: '#' },
                { id: 'a5', title: "Move all the negative elements to one side", difficulty: 'Medium', link: '#' }
            ]
        },
        {
            topic: 'String',
            problems: [
                { id: 's1', title: 'Reverse a String', difficulty: 'Easy', link: '#' },
                { id: 's2', title: 'Check whether a String is Palindrome or not', difficulty: 'Easy', link: '#' },
                { id: 's3', title: 'Find Duplicate characters in a string', difficulty: 'Medium', link: '#' },
                { id: 's4', title: 'Write a Code to check whether one string is a rotation of another', difficulty: 'Medium', link: '#' }
            ]
        },
        {
            topic: 'Binary Trees',
            problems: [
                { id: 'bt1', title: 'Level order traversal', difficulty: 'Easy', link: '#' },
                { id: 'bt2', title: 'Reverse Level Order traversal', difficulty: 'Medium', link: '#' },
                { id: 'bt3', title: 'Height of a tree', difficulty: 'Easy', link: '#' },
                { id: 'bt4', title: 'Diameter of a tree', difficulty: 'Hard', link: '#' }
            ]
        }
    ];

    const totalProblems = dsaSheets.reduce((acc, curr) => acc + curr.problems.length, 0);
    const progress = (completedProblems.length / totalProblems) * 100;

    return (
        <div className="dsa-page container">
            <div className="dsa-header">
                <div className="header-text">
                    <span className="badge">Ultimate DSA Sheet ⚔️</span>
                    <h1>Master <span className="gradient-text">Data Structures </span></h1>
                    <p>The most comprehensive topic-wise sheet to crack top product companies.</p>
                </div>

                <div className="dsa-summary glass-panel">
                    <div className="summary-item">
                        <Trophy color="#fbbf24" />
                        <div>
                            <h4>{completedProblems.length} / {totalProblems}</h4>
                            <p>Solved</p>
                        </div>
                    </div>
                    <div className="summary-item">
                        <Flame color="#f43f5e" />
                        <div>
                            <h4>12 Days</h4>
                            <p>Streak</p>
                        </div>
                    </div>
                    <div className="progress-container">
                        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            </div>

            <div className="sheets-container">
                {dsaSheets.map((sheet, i) => (
                    <div key={i} className="topic-block">
                        <h2 className="topic-title">{sheet.topic}</h2>
                        <div className="problems-table glass-panel">
                            <div className="table-header">
                                <span className="col-status">Status</span>
                                <span className="col-problem">Problem Name</span>
                                <span className="col-diff">Difficulty</span>
                                <span className="col-action">Action</span>
                            </div>
                            {sheet.problems.map((prob) => (
                                <div key={prob.id} className={`table-row ${completedProblems.includes(prob.id) ? 'completed' : ''}`}>
                                    <span className="col-status" onClick={() => toggleProblem(prob.id)}>
                                        {completedProblems.includes(prob.id) ?
                                            <CheckCircle2 color="#10b981" /> :
                                            <Circle color="#94a3b8" />
                                        }
                                    </span>
                                    <span className="col-problem">{prob.title}</span>
                                    <span className={`col-diff ${prob.difficulty.toLowerCase()}`}>{prob.difficulty}</span>
                                    <span className="col-action">
                                        <a href={prob.link} target="_blank" rel="noreferrer" className="solve-btn">
                                            Solve <ExternalLink size={14} />
                                        </a>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .dsa-header {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 4rem;
          margin-bottom: 4rem;
          align-items: center;
        }

        .header-text h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .dsa-summary {
          padding: 2rem;
          display: flex;
          flex-wrap: wrap;
          gap: 2rem;
          position: relative;
        }

        .summary-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .summary-item h4 {
          font-size: 1.5rem;
        }

        .summary-item p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin: 0;
        }

        .progress-container {
          width: 100%;
          height: 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
          overflow: hidden;
          margin-top: 1rem;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          transition: width 0.5s ease-out;
        }

        .topic-block {
          margin-bottom: 4rem;
        }

        .topic-title {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .topic-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--glass-border);
        }

        .problems-table {
          overflow: hidden;
        }

        .table-header, .table-row {
          display: grid;
          grid-template-columns: 80px 1fr 150px 150px;
          padding: 1.25rem 2rem;
          align-items: center;
        }

        .table-header {
          background: rgba(255, 255, 255, 0.03);
          font-weight: 700;
          color: var(--text-secondary);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .table-row {
          border-bottom: 1px solid var(--glass-border);
          transition: var(--transition);
        }

        .table-row:hover {
          background: rgba(255, 255, 255, 0.02);
        }

        .table-row.completed {
          background: rgba(16, 185, 129, 0.05);
        }

        .col-status {
          cursor: pointer;
          display: flex;
          justify-content: center;
        }

        .col-problem {
          font-weight: 500;
          font-size: 1.05rem;
        }

        .col-diff {
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
        }

        .col-diff.easy { color: var(--secondary); }
        .col-diff.medium { color: #f59e0b; }
        .col-diff.hard { color: var(--accent); }

        .solve-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: var(--bg-accent);
          color: white;
          border-radius: 6px;
          font-size: 0.9rem;
          border: 1px solid var(--glass-border);
        }

        .solve-btn:hover {
          background: var(--primary);
          border-color: var(--primary);
        }

        @media (max-width: 992px) {
          .dsa-header { grid-template-columns: 1fr; }
          .table-header, .table-row {
            grid-template-columns: 60px 1fr 100px;
          }
          .col-action { display: none; }
        }
      `}</style>
        </div>
    );
};

export default DSASheets;
