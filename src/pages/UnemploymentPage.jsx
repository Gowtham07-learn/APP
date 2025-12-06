import React, { useState } from 'react';
import { CheckCircle, Clock, FileText, ShieldCheck, AlertCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './UnemploymentPage.css';

const UnemploymentPage = () => {
    const [formData, setFormData] = useState({
        aadhaar: '',
        history: '',
        reason: 'redundancy'
    });
    const [status, setStatus] = useState('idle'); // idle, checking, eligible, ineligible

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const checkEligibility = (e) => {
        e.preventDefault();
        setStatus('checking');
        setTimeout(() => {
            // Dummy logic: if Aadhaar ends in 1, ineligible. Else eligible.
            if (formData.aadhaar.endsWith('1')) {
                setStatus('ineligible');
            } else {
                setStatus('eligible');
            }
        }, 1500);
    };

    return (
        <div className="page-container unemployment-page">
            <div className="page-header">
                <h1>Unemployment Benefits</h1>
                <p>Apply for financial support and track your application status.</p>
            </div>

            <div className="content-grid two-columns">
                <div className="main-column">
                    <Card title="Eligibility Check" className="form-card">
                        <form onSubmit={checkEligibility}>
                            <div className="form-group">
                                <label>Aadhaar Number</label>
                                <input
                                    type="text"
                                    name="aadhaar"
                                    placeholder="Enter 12-digit Aadhaar"
                                    value={formData.aadhaar}
                                    onChange={handleChange}
                                    maxLength={12}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Employment History (Last Role)</label>
                                <input
                                    type="text"
                                    name="history"
                                    placeholder="e.g. Factory Worker, Clerk"
                                    value={formData.history}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Reason for Job Loss</label>
                                <select name="reason" value={formData.reason} onChange={handleChange}>
                                    <option value="redundancy">Redundancy / Layoff</option>
                                    <option value="health">Medical / Health Issues</option>
                                    <option value="closure">Company Closure</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="form-actions">
                                <Button type="submit" variant="primary">
                                    {status === 'checking' ? 'Checking...' : 'Check Eligibility'}
                                </Button>
                            </div>
                        </form>
                    </Card>

                    {status !== 'idle' && (
                        <Card className={`result-card ${status}`}>
                            {status === 'checking' && (
                                <div className="status-content">
                                    <Clock className="spin" size={48} />
                                    <h3>Verifying details...</h3>
                                </div>
                            )}
                            {status === 'eligible' && (
                                <div className="status-content success">
                                    <CheckCircle size={48} />
                                    <h3>You are Eligible!</h3>
                                    <p>Your application has been provisionally approved based on Aadhaar verification.</p>
                                </div>
                            )}
                            {status === 'ineligible' && (
                                <div className="status-content error">
                                    <AlertCircle size={48} />
                                    <h3>Not Eligible</h3>
                                    <p>Based on the provided details, you do not meet the criteria for this scheme.</p>
                                </div>
                            )}
                        </Card>
                    )}

                    {status === 'eligible' && (
                        <div className="timeline-container">
                            <h3>Application Progress</h3>
                            <div className="timeline">
                                <div className="timeline-item active completed">
                                    <div className="timeline-dot">✓</div>
                                    <div className="timeline-content">Eligibility Check</div>
                                </div>
                                <div className="timeline-item active">
                                    <div className="timeline-dot">2</div>
                                    <div className="timeline-content">Verification</div>
                                </div>
                                <div className="timeline-item">
                                    <div className="timeline-dot">3</div>
                                    <div className="timeline-content">Approval</div>
                                </div>
                                <div className="timeline-item">
                                    <div className="timeline-dot">4</div>
                                    <div className="timeline-content">Disbursal</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="side-column">
                    <Card title="Quick Info">
                        <div className="info-item">
                            <ShieldCheck className="info-icon" />
                            <div>
                                <h4>Aadhaar Verified</h4>
                                <p>We use Aadhaar to instantly verify your identity and employment records.</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <FileText className="info-icon" />
                            <div>
                                <h4>Simple Process</h4>
                                <p>Minimal documentation required. AI helps detecting valid claims.</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default UnemploymentPage;
