import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <div className="nav">
        <li>
          <NavLink className={(e) => {return e.isActive?"active":"nav-item"}} to="/">Home</NavLink>
        </li>
        <li>
          <NavLink className={(e) => {return e.isActive?"active":"nav-item"}} to="/About">About</NavLink>
        </li>
        <li>
          <NavLink className={(e) => {return e.isActive?"active":"nav-item"}} to="/Contact">Contact</NavLink>
        </li>
      </div>
    </div>
  );
};

export default Navbar;
