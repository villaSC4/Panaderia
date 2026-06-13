import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="hero-header">
        <nav className="header-nav">
            <strong className="header-logo"> Bakery</strong>
                <div className="header-menu">
                     {['HOME', 'ABOUT US', 'RESERVATION', 'BAKERS'].map((link, index) => (
                    <span key={link}className={`menu-link ${index === 0 ? 'active' : ''}`}  > {link}</span> ))}
                </div>
        </nav>
        
    
        <div className="hero-body">
            <h1 className="hero-title"> LET'S TASTE PERFECTION</h1>
            <button className="hero-button"> ORDER NOW</button>
        </div>

        <div className="header-spacer"></div> 
    </header>
  );
}