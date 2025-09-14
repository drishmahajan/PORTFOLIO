import React, { useContext } from "react";
import './Header.css';
import { Link } from 'react-scroll';
import { NavLink } from 'react-router-dom';
import DarkMode from '../DarkMode/DarkMode';
import { FormattedMessage } from "react-intl";
import { langContext } from '../../context/Context';

const Header = () => {
    const language = useContext(langContext);

    const toggleMenu = () => {
        const navbar = document.querySelector('.navbar');
        navbar.classList.toggle("active");

        window.onscroll = () => {
            if (window.scrollY > 0) {
                document.querySelector(".site-header").classList.add("active");
            } else {
                document.querySelector(".site-header").classList.remove("active");
            }
            navbar.classList.remove("active");
        };
    };

    return (
        <header className="site-header">
            <div id="menu-btn" className="fas fa-bars" onClick={toggleMenu}></div>

            <NavLink className="logo" to="/">
                <p><span>Drish</span></p>
            </NavLink>

            <nav className="navbar">
                <Link to="home" spy={true} offset={-150} href="#home">
                    <FormattedMessage id='home' defaultMessage='Home' />
                </Link>
                <Link to="about" spy={true} offset={-150} href="#about">
                    <FormattedMessage id='about' defaultMessage='About Me' />
                </Link>
                
                <Link to="projects" spy={true} offset={-150} href="#projects">
                    <FormattedMessage id='projects' defaultMessage='Projects' />
                </Link>
                <Link to="contact" spy={true} offset={-150} href="#contact">
                    <FormattedMessage id='contact' defaultMessage='Contact' />
                </Link>
            </nav>

            <div className="switch" id="switch">
                <DarkMode />
            </div>
        </header>
    );
};

export default React.memo(Header);
