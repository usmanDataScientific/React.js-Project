import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navber">
      <div className="logo">E-Commerce <span>Websites</span></div>
      <ul className="nav-link">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/product">Products</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/cart">Add to Cart</Link></li>
      </ul>
    </div>
  );
}

export default Navbar;
