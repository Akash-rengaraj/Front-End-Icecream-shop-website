import React from 'react';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import logoImg from '../assets/images/logos/millora_logo_bg_removed.png';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <img src={logoImg} alt="Millora" className="footer-logo" />
                        <p className="footer-desc">
                            Crafting moments of pure joy with every scoop.
                            Experience the art of premium ice cream.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link"><Instagram size={20} /></a>
                            <a href="#" className="social-link"><Facebook size={20} /></a>
                            <a href="#" className="social-link"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Explore</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/experience">Flavorverse</a></li>
                            <li><a href="/shop">Shop</a></li>
                            <li><a href="#">Our Story</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Support</h4>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Shipping Info</a></li>
                            <li><a href="#">Returns</a></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4 className="footer-heading">Join the Club</h4>
                        <p>Subscribe for exclusive flavors and offers.</p>
                        <form className="newsletter-form">
                            <div className="input-group">
                                <Mail size={18} className="input-icon" />
                                <input type="email" placeholder="Your email address" />
                            </div>
                            <button type="submit" className="btn btn-primary">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Millora Ice Cream. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
