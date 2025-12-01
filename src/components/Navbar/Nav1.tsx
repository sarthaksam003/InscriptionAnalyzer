import React, { useState, useEffect } from "react";
import logo from "@assets/Frame1.png"
import { NavLink } from "react-router-dom";
import { isAuthenticated, logout } from "@/utils/auth";
import { Menu, X } from "lucide-react";
import meityLogo from "@assets/meitylogo2.png";

interface NavItem {
    path: string;
    label: string;
    end?: boolean;
}
interface NavProps {
    scrollToSection: (position: number) => void;
}

const Nav: React.FC<NavProps> = ({ scrollToSection }) => {
    // const authenticated = isAuthenticated();
    const [authenticated, ToggleAuthenticated] = useState(false);
    const [mobileNavbarOpen, setMobileNavbarOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);

    const protectedLinks: NavItem[] = [
        { path: "/home", label: "Home", end: true },
        { path: "/feed", label: "Feed", end: true },
        { path: "/upload", label: "Upload", end: true },
        { path: "/profile", label: "Profile", end: true },
    ];

    const publicLinks: NavItem[] = [];

    const linksToShow = authenticated ? protectedLinks : publicLinks;
    const [scrollPosition, setScrollPosition] = useState(0);

    const handleScroll = () => {
        setScrollPosition(window.scrollY);
    };

    const openMobileNavbarHandler = () => {
        if (mobileNavbarOpen) {
            // If closing, trigger the closing animation
            setIsClosing(true);
            setTimeout(() => {
                setMobileNavbarOpen(false);
                setIsClosing(false);
            }, 300); // Match this with your animation duration
        } else {
            // If opening, just open it
            setMobileNavbarOpen(true);
        }
    }

    const handleNavClick = (position: number) => {
        setIsClosing(true);
        setTimeout(() => {
            setMobileNavbarOpen(false);
            setIsClosing(false);
            scrollToSection(position);
        }, 300);
    }

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <div className="navbar-gradient">
                <div className="mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-6 navbar-logos">
                    <NavLink to="/home" className="flex items-center space-x-3">
                        <img src={logo} alt="company Logo" className="h-11" />
                        <div>
                            <h1 className="text-xl font-bold text-primary-text">Inscriptions Platform</h1>
                            <p className="text-sm text-primary-text">C-DAC Bangalore</p>
                        </div>
                    </NavLink>
                    <img src={meityLogo} alt="company Logo" className="h-18" />
                </div>
                <div className="mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-6 navbar-logos-mob">
                    <NavLink to="/home" className="flex items-center space-x-3">
                        <img src={logo} alt="company Logo" className="h-9" />
                        <div>
                            <p className="font-bold text-primary-text">Inscriptions Platform</p>
                            <p className="text-sm text-primary-text">C-DAC Bangalore</p>
                        </div>
                    </NavLink>
                    <img src={meityLogo} alt="company Logo" className="h-11" />
                </div>
                <hr className="border-t border-white opacity-60" />
                <div className="navbar-gradient" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                    <nav className={`top-0 z-50 text-secondary-text navbar-shadow ${scrollPosition > 200 ? "navscrollbehavior" : "w-100C"}`} style={{ backgroundColor: "transparent" }} >
                        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex items-center justify-between h-16">
                                {authenticated ? "" : (<div className="flex items-center space-x-3 nav-focus-styling">

                                    <div className="pt-2 navbar-list" style={{ userSelect: "none" }}>
                                        <ul className="space-y-2 flex-row text-white header-links" style={{ display: "flex", flexDirection: "row", gap: "1rem" }}>
                                            <li className="header-link-items cursor-pointer" onClick={() => { scrollToSection(0) }}><a className="header-link-item-anchor transition-colors">Home</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => { scrollToSection(900) }}><a className="header-link-item-anchor transition-colors">Featured Discoveries</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => { scrollToSection(1540) }}><a className="header-link-item-anchor transition-colors">How it works</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => { scrollToSection(2140) }}><a className="header-link-item-anchor transition-colors">Recent Discoveries</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => { scrollToSection(2940) }}><a className="header-link-item-anchor transition-colors">Community</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => { scrollToSection(3570) }}><a className="header-link-item-anchor transition-colors">Get Started</a></li>
                                        </ul>
                                    </div>
                                    {mobileNavbarOpen ? <X onClick={openMobileNavbarHandler} /> :
                                        <Menu className="hamburger-icon" onClick={openMobileNavbarHandler} />
                                    }
                                </div>)}
                                <div className="hidden md:flex space-x-6 header-links header-link-items">
                                    {linksToShow.map(({ path, label, end }) => (
                                        <NavLink
                                            key={path}
                                            to={path}
                                            end={end}
                                            className={({ isActive }) =>
                                                `text-white transition-colors ${isActive ? "text-white border-b-2 font-semibold" : ""
                                                }`
                                            }
                                        >
                                            {label}
                                        </NavLink>
                                    ))}
                                </div>
                                <div className="flex justify-between items-center space-x-3">
                                    <div className="ps-4 flex items-center justify-between">
                                        {authenticated && (
                                            <button
                                                // onClick={logout}
                                                onClick={() => ToggleAuthenticated(false)}
                                                className="bg-primary-dark text-white border-2 border-white cursor-pointer hover:bg-primary/80 px-4 py-2 rounded-lg font-medium transition-colors"
                                            >
                                                Logout
                                            </button>
                                        )}
                                        {!authenticated && (
                                            <button
                                                // onClick={logout}
                                                onClick={() => ToggleAuthenticated(true)}
                                                className="bg-primary-light border-2 border-white cursor-pointer text-primary-text hover:bg-primary/80 px-4 py-2 rounded-lg font-medium transition-colors"
                                            >
                                                Login
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {mobileNavbarOpen &&
                            <div className={`mobile-navbar ${isClosing ? 'mobile-navbar-closing' : ''}`}>
                                {authenticated ? "" : (
                                    <div className="pt-2 ">
                                        <ul className="mt-15 space-y-10 flex flex-col items-center text-white">
                                            <li className="header-link-items cursor-pointer" onClick={() => handleNavClick(0)}><a className="header-link-item-anchor transition-colors">Home</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => handleNavClick(1100)}><a className="header-link-item-anchor transition-colors">Featured Discoveries</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => handleNavClick(2080)}><a className="header-link-item-anchor transition-colors">How it works</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => handleNavClick(3200)}><a className="header-link-item-anchor transition-colors">Recent Discoveries</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => handleNavClick(4500)}><a className="header-link-item-anchor transition-colors">Community</a></li>
                                            <li className="header-link-items cursor-pointer" onClick={() => handleNavClick(5725)}><a className="header-link-item-anchor transition-colors">Get Started</a></li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        }
                    </nav>
                </div>
            </div>
        </>
    )
}

export default Nav;