import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, FileText, Shield, CreditCard, BookOpen, Menu, X, Landmark } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: 'Home', path: '/', icon: <Home size={18} /> },
        { name: 'Unemployment', path: '/unemployment', icon: <Users size={18} /> },
        { name: 'UTIN', path: '/utin', icon: <FileText size={18} /> },
        { name: 'Transparency', path: '/finance', icon: <Landmark size={18} /> },
        { name: 'Fraud AI', path: '/fraud', icon: <Shield size={18} /> },
        { name: 'Payments', path: '/payments', icon: <CreditCard size={18} /> },
        { name: 'Literacy', path: '/literacy', icon: <BookOpen size={18} /> },
    ];

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo">
                    <div className="logo-icon">
                        <img src="/image.png" alt="Emblem" style={{ height: '32px' }} />
                    </div>
                    {/* Using text for now as I don't have the emblem image */}
                    <span className="logo-text">DEEP India</span>
                </Link>

                {/* Desktop Menu */}
                <div className="navbar-menu desktop-only">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="mobile-menu">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                                onClick={() => setIsOpen(false)}
                            >
                                {item.icon}
                                <span>{item.name}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
