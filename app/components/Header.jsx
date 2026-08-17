"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="property-header">

            <nav className="navbar navbar-expand-lg">

                <div className="container">

                    {/* Logo */}
                    <Link href="/" className="property-logo">
                        <div className="logo-icon">
                            <span className="building building-one"></span>
                            <span className="building building-two"></span>
                            <span className="building building-three"></span>

                            <span className="logo-arc arc-one"></span>
                            <span className="logo-arc arc-two"></span>
                        </div>

                        <div className="logo-text">
                            <strong>PROPERTY</strong>
                            <small>~ tagline goes here ~</small>
                        </div>
                    </Link>


                    {/* Mobile Toggle Button */}
                    <button
                        type="button"
                        className="navbar-toggler"
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span>
                            {menuOpen ? "✕" : "☰"}
                        </span>
                    </button>


                    {/* Navigation */}
                    <div
                        className={`navbar-collapse ${
                            menuOpen ? "show-menu" : ""
                        }`}
                    >

                        <ul className="navbar-nav mx-auto">

                            <li className="nav-item active">
                                <Link
                                    href="/"
                                    className="nav-link"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    href="#work"
                                    className="nav-link"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Our Work
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    href="#about"
                                    className="nav-link"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    About
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    href="#contact"
                                    className="nav-link"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Contact
                                </Link>
                            </li>

                        </ul>


                        {/* Phone */}
                        <a
                            href="tel:5555555555"
                            className="header-phone"
                        >
                            <i className="fa-solid fa-phone"></i>

                            <span>
                                (555) 555-5555
                            </span>
                        </a>

                    </div>

                </div>

            </nav>

        </header>
    );
}