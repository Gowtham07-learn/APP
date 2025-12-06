import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, Activity, Info, X } from 'lucide-react';
import Card from '../components/Card';
import './FraudPage.css';

const FraudPage = () => {
    const [selectedTxn, setSelectedTxn] = useState(null);

    const flaggedTransactions = [
        { id: 'F-9021', amount: '₹50,00,000', date: '2024-12-05', reason: 'High velocity transfer to new account', risk: 95, location: 'Mumbai' },
        { id: 'F-9022', amount: '₹1,20,000', date: '2024-12-04', reason: 'Multiple small transactions in <1 min', risk: 78, location: 'Bangalore' },
        { id: 'F-9023', amount: '₹8,50,000', date: '2024-12-03', reason: 'Geo-location mismatch (India -> Russia)', risk: 88, location: 'Moscow' },
        { id: 'F-9024', amount: '₹2,10,000', date: '2024-12-02', reason: 'Unusual spending pattern', risk: 65, location: 'Delhi' },
    ];

    // Simple SVG Line Chart Data
    const chartData = [20, 45, 30, 80, 50, 90, 40, 60, 20, 50, 80, 100];
    const maxVal = Math.max(...chartData);
    const points = chartData.map((val, idx) => {
        const x = (idx / (chartData.length - 1)) * 100;
        const y = 100 - (val / maxVal) * 100;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="page-container fraud-page">
            <div className="page-header highlight-red">
                <h1>AI Fraud Detection Dashboard</h1>
                <p>Real-time anomaly detection and risk assessment.</p>
            </div>

            <div className="dashboard-grid">
                {/* KPI Cards */}
                <Card className="kpi-card danger">
                    <div className="kpi-icon"><AlertTriangle /></div>
                    <div className="kpi-value">12</div>
                    <div className="kpi-label">Critical Alerts</div>
                </Card>
                <Card className="kpi-card warning">
                    <div className="kpi-icon"><ShieldAlert /></div>
                    <div className="kpi-value">45</div>
                    <div className="kpi-label">Suspicious Activities</div>
                </Card>
                <Card className="kpi-card info">
                    <div className="kpi-icon"><Activity /></div>
                    <div className="kpi-value">99.8%</div>
                    <div className="kpi-label">System Integrity</div>
                </Card>

                {/* Chart Section */}
                <Card title="Monthly Transaction Anomalies" className="chart-card">
                    <div className="chart-container">
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="line-chart">
                            <defs>
                                <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#dc3545" stopOpacity="0.4" />
                                    <stop offset="100%" stopColor="#dc3545" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <polygon points={`0,100 ${points} 100,100`} fill="url(#gradient)" />
                            <polyline points={points} fill="none" stroke="#dc3545" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                        </svg>
                        <div className="chart-labels">
                            <span>Week 1</span>
                            <span>Week 2</span>
                            <span>Week 3</span>
                            <span>Week 4</span>
                        </div>
                    </div>
                </Card>

                {/* Transactions Table */}
                <Card title="Flagged Transactions (High Risk)" className="table-card">
                    <table className="fraud-table">
                        <thead>
                            <tr>
                                <th>Txn ID</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Risk Score</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flaggedTransactions.map((txn) => (
                                <tr key={txn.id}>
                                    <td>{txn.id}</td>
                                    <td>{txn.date}</td>
                                    <td>{txn.amount}</td>
                                    <td>
                                        <div className="risk-badge">
                                            <div
                                                className="risk-bar"
                                                style={{
                                                    width: `${txn.risk}%`,
                                                    backgroundColor: txn.risk > 80 ? '#dc3545' : '#ffc107'
                                                }}
                                            ></div>
                                            <span>{txn.risk}/100</span>
                                        </div>
                                    </td>
                                    <td>
                                        <button className="explain-btn" onClick={() => setSelectedTxn(txn)}>
                                            <Info size={16} /> Explain
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
            </div>

            {/* Explanation Modal */}
            {selectedTxn && (
                <div className="modal-overlay" onClick={() => setSelectedTxn(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>AI Risk Analysis</h3>
                            <button className="close-btn" onClick={() => setSelectedTxn(null)}><X /></button>
                        </div>
                        <div className="modal-body">
                            <div className="risk-score-large" style={{ color: selectedTxn.risk > 80 ? '#dc3545' : '#ffc107' }}>
                                {selectedTxn.risk}
                                <span>Risk Score</span>
                            </div>
                            <div className="analysis-details">
                                <p><strong>Transaction ID:</strong> {selectedTxn.id}</p>
                                <p><strong>Flagged Reason:</strong> {selectedTxn.reason}</p>
                                <p><strong>Location:</strong> {selectedTxn.location}</p>
                                <div className="ai-explanation">
                                    <h4><Activity size={16} /> Model Insight</h4>
                                    <p>
                                        Our anomaly detection model flagged this transaction because it deviates significantly
                                        from the user's typical spending behavior and involves a high-risk geographic location.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FraudPage;
