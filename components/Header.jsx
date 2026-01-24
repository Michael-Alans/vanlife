import React from "react"
import { Link, NavLink } from "react-router-dom"
import avatarIcon from "../assets/images/avatar-icon.png";
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import avatarIcon from "../assets/images/avatar-icon.png";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(prev => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    function fakeLogOut() {
        localStorage.removeItem("loggedin");
        closeMenu();
    }

    return (
        <header className="site-header">
            <Link className="site-logo" to="/" onClick={closeMenu}>#VanLife</Link>
            
            {/* Hamburger Button */}
            <button 
                className={`menu-toggle ${isMenuOpen ? "open" : ""}`} 
                onClick={toggleMenu}
                aria-label="Toggle navigation"
            >
                <span className="hamburger-bar"></span>
                <span className="hamburger-bar"></span>
                <span className="hamburger-bar"></span>
            </button>

            <nav className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
                <NavLink to="host" className={({isActive}) => isActive ? "active-link" : ""} onClick={closeMenu}>
                    Host
                </NavLink>
                <NavLink to="about" className={({isActive}) => isActive ? "active-link" : ""} onClick={closeMenu}>
                    About
                </NavLink>
                <NavLink to="vans" className={({isActive}) => isActive ? "active-link" : ""} onClick={closeMenu}>
                    Vans
                </NavLink>
                <Link to="login" className="login-link" onClick={closeMenu}>
                    <img src={avatarIcon} className="login-icon" alt="Login" />
                </Link>
                <button className="logout-btn" onClick={fakeLogOut}>Logout</button>
            </nav>
        </header>
    );
}
export default function Header() {
    const activeStyles = {
        fontWeight: "bold",
        textDecoration: "underline",
        color: "#161616"
    }
    
    function fakeLogOut() {
        localStorage.removeItem("loggedin")
    }
    
    return (
        <header>
            <Link className="site-logo" to="/">#VanLife</Link>
            <nav>
                <NavLink 
                    to="host"
                    style={({isActive}) => isActive ? activeStyles : null}
                >
                    Host
                </NavLink>
                <NavLink 
                    to="about"
                    style={({isActive}) => isActive ? activeStyles : null}
                >
                    About
                </NavLink>
                <NavLink 
                    to="vans"
                    style={({isActive}) => isActive ? activeStyles : null}
                >
                    Vans
                </NavLink>
                <Link to="login" className="login-link">
                    <img 
                        src={avatarIcon}
                        className="login-icon"
                    />
                </Link>
                <button onClick={fakeLogOut}>X</button>
            </nav>
        </header>
    )
}
