import React, { useState } from 'react';
import { Search, Lock, Eye, Download, FileText } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './FinancePage.css';

const FinancePage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const spendingData = [
        { id: 'TXN-8821', category: 'Infrastructure', amount: '₹12,50,00,000', date: '2024-12-01', status: 'Cleared' },
        { id: 'TXN-8822', category: 'Education Subsidy', amount: '₹4,20,00,000', date: '2024-12-02', status: 'Cleared' },
        { id: 'TXN-8823', category: 'Healthcare Grants', amount: '₹8,50,00,000', date: '2024-12-02', status: 'Pending Audit' },
        { id: 'TXN-8824', category: 'Defense R&D', amount: 'Confidential', date: '2024-12-03', status: 'Locked', locked: true },
        { id: 'TXN-8825', category: 'Rural Development', amount: '₹3,00,00,000', date: '2024-12-03', status: 'Cleared' },
    ];

    const welfareLogs = [
        { id: 'W-1001', scheme: 'Unemployment Aid', beneficiaries: 12500, disbursed: '₹12.5 Cr', region: 'Uttar Pradesh' },
        { id: 'W-1002', scheme: 'Digital Literacy', beneficiaries: 8500, disbursed: '₹4.2 Cr', region: 'Tamil Nadu' },
        { id: 'W-1003', scheme: 'Farm Subsidies', beneficiaries: 30000, disbursed: '₹45.0 Cr', region: 'Punjab' },
    ];

    return (
        <div className="page-container finance-page">
            <div className="page-header">
                <h1>Public Finance Transparency Portal</h1>
                <p>Real-time access to government spending, subsidies, and audit logs.</p>
            </div>

            <div className="actions-bar">
                <div className="search-wrapper">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search public financial records (ID, Category, Dept)..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button variant="outline">
                    <FileText size={16} style={{ marginRight: '8px' }} />
                    View Audit Logs
                </Button>
            </div>

            <div className="content-grid">
                <Card title="Recent Government Spending">
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Transaction ID</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {spendingData.map((row) => (
                                    <tr key={row.id} className={row.locked ? 'locked-row' : ''}>
                                        <td>{row.id}</td>
                                        <td>{row.category}</td>
                                        <td>{row.date}</td>
                                        <td>
                                            {row.locked ? (
                                                <span className="locked-text"><Lock size={12} /> Restricted</span>
                                            ) : row.amount}
                                        </td>
                                        <td>
                                            <span className={`status-badge ${row.status.toLowerCase().replace(' ', '-')}`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td>
                                            {row.locked ? (
                                                <button className="icon-btn disabled" disabled><Lock size={16} /></button>
                                            ) : (
                                                <button className="icon-btn"><Eye size={16} /></button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                <Card title="Welfare Disbursement Logs" className="mt-6">
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Scheme ID</th>
                                    <th>Scheme Name</th>
                                    <th>Region</th>
                                    <th>Beneficiaries</th>
                                    <th>Total Disbursed</th>
                                    <th>Receipt</th>
                                </tr>
                            </thead>
                            <tbody>
                                {welfareLogs.map((log) => (
                                    <tr key={log.id}>
                                        <td>{log.id}</td>
                                        <td>{log.scheme}</td>
                                        <td>{log.region}</td>
                                        <td>{log.beneficiaries.toLocaleString()}</td>
                                        <td>{log.disbursed}</td>
                                        <td>
                                            <button className="icon-btn"><Download size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default FinancePage;
