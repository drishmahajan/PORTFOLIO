import React, { useContext } from "react";
import './Header.css';

import { NavLink } from 'react-router-dom';
import DarkMode from '../DarkMode/DarkMode';
import { FormattedMessage } from "react-intl";
import { langContext } from '../../context/Context';

const HeaderPage = () => {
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
                <span>Drish</span>
            </NavLink>

            <nav className="navbar">
                <NavLink to="/" offset={-150} duration={500}>
                    <FormattedMessage id='home' defaultMessage='Home' />
                </NavLink>
                <NavLink to="/about" offset={-150} duration={500}>
                    <FormattedMessage id='about' defaultMessage='About Me' />
                </NavLink>
               
            </nav>

            <div className="switch" id="switch">
                <DarkMode />
            </div>
        </header>
    );
};

export default React.memo(HeaderPage);
