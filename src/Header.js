import React from "react";
import "./Header.css";
import { NavLink } from "react-router-dom";
import { useState } from 'react'

const Header = () => {
  const[isOpen, setIsOpen] = useState(false);
  const displayMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="name"><span>Akshay</span><span style={{ color: "rgb(23,220,244" }}> Solanke</span></div>
      {/* menubar */}
      <div className="menu" onClick={displayMenu}>
        <div className="menu-icon"></div>
        <div className="menu-icon"></div>
        <div className="menu-icon"></div>
      </div>
      <ul className={isOpen ? `nav-links active` : `nav-links`}>
        <li>
          <NavLink to={"/"} onClick={displayMenu}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"/about"} onClick={displayMenu}>About</NavLink>
        </li>
        <li>
          <NavLink to={"/education"} onClick={displayMenu}>Eduction</NavLink>
        </li>
        <li>
          <NavLink to={"/skills"} onClick={displayMenu}>Skills</NavLink>
        </li>
        <li>
          <NavLink to={"/projects"} onClick={displayMenu}>Projects</NavLink>
        </li>
        <li>
          <NavLink to={"/contact"} onClick={displayMenu}>Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
