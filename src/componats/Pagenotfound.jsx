import React from "react";
import { NavLink } from "react-router-dom";

const Pagenotfound = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8f9fa",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "120px", fontWeight: "bold", margin: 0 }}>
        4<span style={{ color: "#8DA493" }}>0</span>4
      </h1>
      <h2 style={{ fontSize: "36px", marginTop: "20px" }}>
        Page Not Found
      </h2>
      <p style={{ fontSize: "18px", color: "#6c757d", marginTop: "10px" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <NavLink
        to="/"
        style={{
          marginTop: "30px",
          textDecoration: "none",
          backgroundColor: "#8DA493",
          color: "white",
          padding: "12px 25px",
          borderRadius: "50px",
          fontWeight: "bold",
          transition: "0.3s",
        }}
        onMouseEnter={(e) => (e.target.style.opacity = 0.8)}
        onMouseLeave={(e) => (e.target.style.opacity = 1)}
      >
        Go Back Home
      </NavLink>
    </div>
  );
};

export default Pagenotfound;
