import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-left">
                    <h3>DEEP India</h3>
                    <p>Digital Economic Empowerment Portal</p>
                    <p className="copyright">© 2025 Government of India. All rights reserved.</p>
                </div>
                <div className="footer-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Use</a>
                    <a href="#">Accessibility</a>
                    <a href="#">Contact Support</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
