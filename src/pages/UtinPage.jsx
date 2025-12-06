import React, { useState } from 'react';
import { QrCode, CreditCard, Shield, CheckCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './UtinPage.css';

const UtinPage = () => {
    const [formData, setFormData] = useState({
        pan: '',
        aadhaar: '',
        gstin: ''
    });
    const [generatedUtin, setGeneratedUtin] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const generateUtin = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            // Dummy UTIN generation: IN-XXXX-YYYY-ZZZZ
            const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
            setGeneratedUtin(`IN-${formData.pan || 'XXXX'}-${randomStr}-2025`);
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="page-container utin-page">
            <div className="page-header">
                <h1>Unified Tax Identity Number (UTIN)</h1>
                <p>Simplifying taxation by merging PAN, Aadhaar, and GSTIN into one secure identity.</p>
            </div>

            <div className="content-grid two-columns">
                <div className="form-column">
                    <Card title="Generate Status" className="form-card">
                        <form onSubmit={generateUtin}>
                            <div className="form-group">
                                <label>PAN Number</label>
                                <input
                                    type="text"
                                    name="pan"
                                    placeholder="Permanent Account Number"
                                    value={formData.pan}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Aadhaar Number</label>
                                <input
                                    type="text"
                                    name="aadhaar"
                                    placeholder="12-digit Aadhaar"
                                    value={formData.aadhaar}
                                    onChange={handleChange}
                                    maxLength={12}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>GSTIN (Optional)</label>
                                <input
                                    type="text"
                                    name="gstin"
                                    placeholder="Goods and Services Tax ID"
                                    value={formData.gstin}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-info">
                                <p>By tapping "Generate", you consent to linking these IDs securely.</p>
                            </div>

                            <Button type="submit" variant="primary" className="w-full">
                                {loading ? 'Generating...' : 'Generate UTIN'}
                            </Button>
                        </form>
                    </Card>

                    <Card title="Why switch to UTIN?" className="benefit-card">
                        <ul className="benefit-list">
                            <li><CheckCircle size={16} /> simplifies tax filing across all platforms</li>
                            <li><CheckCircle size={16} /> Reduces tax evasion through cross-verification</li>
                            <li><CheckCircle size={16} /> Single ID for both personal and business taxes</li>
                        </ul>
                    </Card>
                </div>

                <div className="result-column">
                    {!generatedUtin && !loading && (
                        <div className="placeholder-state">
                            <CreditCard size={64} color="#ccc" />
                            <h3>Your UTIN Card will appear here</h3>
                            <p>Complete the form to generate your digital tax identity.</p>
                        </div>
                    )}

                    {loading && (
                        <div className="placeholder-state">
                            <div className="spin-loader"></div>
                            <h3>Generating Secure ID...</h3>
                        </div>
                    )}

                    {generatedUtin && (
                        <div className="utin-card-wrapper animate-in">
                            <div className="utin-card">
                                <div className="utin-header">
                                    <span className="govt-label">Government of India</span>
                                    <img src="/image.png" alt="Emblem" className="emblem-mini" />
                                </div>
                                <div className="utin-body">
                                    <div className="utin-chip">
                                        <div className="chip-sim"></div>
                                    </div>
                                    <div className="utin-details">
                                        <label>UTIN Number</label>
                                        <div className="code">{generatedUtin}</div>
                                    </div>
                                    <div className="utin-qr">
                                        <QrCode size={64} />
                                    </div>
                                </div>
                                <div className="utin-footer">
                                    <span>Authorized Digital Tax Identity</span>
                                    <Shield size={16} />
                                </div>
                            </div>

                            <div className="actions">
                                <Button variant="outline">Download PDF</Button>
                                <Button variant="secondary">View Linked Records</Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UtinPage;
