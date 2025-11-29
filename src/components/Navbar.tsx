import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Menu, X } from 'lucide-react';
import './Navbar.css';

import logoImg from '../assets/images/logos/millora_logo_bg_removed.png';

const Navbar: React.FC = () => {
    const { cartCount, toggleCart } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50 || location.pathname !== '/') {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        // Initial check
        handleScroll();

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <img src={logoImg} alt="Millora" className="logo-img" />
                </Link>
                <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMenuOpen(false)}>About</NavLink>
                    <NavLink to="/shop" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMenuOpen(false)}>Shop</NavLink>
                </div>
                <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <div className="cart-icon" onClick={toggleCart}>
                    <ShoppingCart size={24} />
                    {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;