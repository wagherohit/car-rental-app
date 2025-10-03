import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const navigate = useNavigate();
     const userData = JSON.parse(sessionStorage.getItem('userData'));


  const handleLogout = () => {
    sessionStorage.removeItem('userData');
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg shadow-sm bg-white">
      <div className="container">
        {/* Brand */}
        <h1 className="fw-bold m-0" style={{ fontSize: "28px" }}>
          <span>R</span>
          <span style={{ color: "#8DA493" }}>E</span>
          <span>N</span>
          <span style={{ color: "#8DA493" }}>T</span>
        </h1>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav links + right section */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto ms-4">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/model">Model</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/service">Service</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/bookings">Booking</NavLink>
            </li>
          </ul>

          {/* Right side: Search + Profile/Login */}
          <div className="d-flex align-items-center gap-3">
            {/* ✅ Search Box styled */}
            <div className="input-group" style={{ width: "220px" }}>
              <input
                type="text"
                placeholder="Search cars..."
                className="form-control"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="input-group-text bg-white">
                <i className="bi bi-search"></i>
              </span>
            </div>

            {userData ? (
              <>
                {/* Profile Image + Username */}
                <div className="d-flex align-items-center">
                <img style={{borderRadius:"30px", width:'80px'}} className="img-fluid" src={userData.profile} alt="profile" />

                  <span className="fw-semibold">{userData.username}</span>
                </div>

                {/* Logout Button */}
                <button
                  className="btn btn-outline-dark btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink className="btn btn-dark btn-sm text-light" to="/signup">
                Sign Up
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
