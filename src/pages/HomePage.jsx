import React from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, Shield, CreditCard, BookOpen, Landmark, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import './HomePage.css';

const HomePage = () => {
    const modules = [
        {
            title: 'Unemployment Benefits',
            desc: 'Verify eligibility and apply for government support securely.',
            path: '/unemployment',
            icon: <Users size={32} color="#1a3c6c" />
        },
        {
            title: 'UTIN Generation',
            desc: 'Unified Tax Identity Number for simpler taxation and ID.',
            path: '/utin',
            icon: <FileText size={32} color="#4a90e2" />
        },
        {
            title: 'Public Finance',
            desc: 'Transparent access to government spending and audits.',
            path: '/finance',
            icon: <Landmark size={32} color="#1a3c6c" />
        },
        {
            title: 'AI Fraud Detection',
            desc: 'Advanced monitoring to prevent financial anomalies.',
            path: '/fraud',
            icon: <Shield size={32} color="#dc3545" />
        },
        {
            title: 'Payment Oversight',
            desc: 'Track and secure digital transactions in real-time.',
            path: '/payments',
            icon: <CreditCard size={32} color="#28a745" />
        },
        {
            title: 'Digital Literacy',
            desc: 'Learn about digital finance, taxes, and safety.',
            path: '/literacy',
            icon: <BookOpen size={32} color="#ffc107" />
        }
    ];

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Building a Digitally Inclusive India</h1>
                    <p>
                        DEEP India bridges the gap between technology and welfare.
                        We aim to eradicate poverty and unemployment through transparent,
                        AI-driven governance and accessible digital services for every citizen.
                    </p>
                </div>
            </section>

            <section className="modules-section">
                <h2>DEEP India Services</h2>
                <div className="modules-grid">
                    {modules.map((mod, index) => (
                        <Link to={mod.path} key={index} className="module-link">
                            <Card className="module-card">
                                <div className="module-icon">
                                    {mod.icon}
                                </div>
                                <h3>{mod.title}</h3>
                                <p>{mod.desc}</p>
                                <div className="module-footer">
                                    <span>Access Module</span>
                                    <ArrowRight size={16} />
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
