import React, { useState } from 'react';
import { Send, MapPin, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './PaymentPage.css';

const PaymentPage = () => {
    const [formData, setFormData] = useState({
        receiver: '',
        amount: '',
        purpose: '',
        location: 'Bangalore, KA'
    });
    const [showWarning, setShowWarning] = useState(false);
    const [status, setStatus] = useState('idle');

    const THRESHOLD = 50000;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (Number(formData.amount) > THRESHOLD) {
            setShowWarning(true);
            return;
        }
        processPayment();
    };

    const processPayment = () => {
        setShowWarning(false);
        setStatus('processing');
        setTimeout(() => {
            setStatus('success');
            setFormData({ receiver: '', amount: '', purpose: '', location: 'Bangalore, KA' });
        }, 2000);
    };

    return (
        <div className="page-container payment-page">
            <div className="page-header highlight-green">
                <h1>Digital Payment Oversight</h1>
                <p>Secure, monitored transactions with real-time fraud prevention.</p>
            </div>

            <div className="content-grid two-columns reverse">
                <div className="info-column">
                    <Card title="Security Controls">
                        <div className="security-item">
                            <MapPin className="sec-icon" size={24} />
                            <div>
                                <h4>Geo-Location Tracking</h4>
                                <p>Transactions are tagged with your current location ({formData.location}).</p>
                            </div>
                        </div>
                        <div className="security-item">
                            <Shield className="sec-icon" size={24} />
                            <div>
                                <h4>Real-Time Oversight</h4>
                                <p>AI scans recipient IDs against blacklists instantly.</p>
                            </div>
                        </div>
                        <div className="security-item">
                            <AlertCircle className="sec-icon" size={24} />
                            <div>
                                <h4>High-Value Alerts</h4>
                                <p>Transfers above ₹50,000 require additional confirmation.</p>
                            </div>
                        </div>
                    </Card>

                    <div className="secure-badge">
                        <Shield size={16} /> Secured by DEEP India Gateway
                    </div>
                </div>

                <div className="form-column">
                    <Card title="Initiate Payment" className="payment-card">
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Receiver ID (UPI / Account)</label>
                                <input
                                    type="text"
                                    name="receiver"
                                    placeholder="user@upi"
                                    value={formData.receiver}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Amount (₹)</label>
                                <input
                                    type="number"
                                    name="amount"
                                    placeholder="0.00"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Purpose</label>
                                <select name="purpose" value={formData.purpose} onChange={handleChange}>
                                    <option value="">Select Purpose</option>
                                    <option value="vendor">Vendor Payment</option>
                                    <option value="rent">Rent / Utility</option>
                                    <option value="family">Family / Friends</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Location (Auto-detected)</label>
                                <div className="location-field">
                                    <MapPin size={16} />
                                    <span>{formData.location}</span>
                                </div>
                            </div>

                            <Button type="submit" variant="primary" className="w-full mt-2">
                                {status === 'processing' ? 'Processing...' : 'Initiate Payment'}
                            </Button>
                        </form>
                    </Card>

                    {status === 'success' && (
                        <div className="success-toast">
                            <CheckCircle size={20} /> Payment Successful!
                        </div>
                    )}
                </div>
            </div>

            {showWarning && (
                <div className="modal-overlay">
                    <div className="modal-content warning-modal">
                        <div className="warning-icon-wrapper">
                            <AlertCircle size={48} color="#dc3545" />
                        </div>
                        <h3>High Value Transaction</h3>
                        <p>
                            You are attempting to transfer <strong>₹{Number(formData.amount).toLocaleString()}</strong>.
                            This exceeds the ₹{THRESHOLD.toLocaleString()} auto-clearance limit.
                        </p>
                        <p className="warning-note">
                            This transaction will be flagged for AML (Anti-Money Laundering) review.
                        </p>
                        <div className="modal-actions">
                            <Button variant="outline" onClick={() => setShowWarning(false)}>Cancel</Button>
                            <Button variant="danger" onClick={processPayment}>Proceed Anyway</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PaymentPage;
