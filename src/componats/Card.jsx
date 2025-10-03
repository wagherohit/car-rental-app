import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Card = ({ id, logo, img, name, perDayRent, speed_kph,
  speed_s_0_100_kph,
  power_ps,
  engine,}) => {
const navigate = useNavigate()
  return (
    <>
    <hr />
      <div className="container-fluid bg-white py-5">
      <div className=" row align-items-center justify-content-center">
         <h1 style={{fontSize:'60px', fontFamily:'cursive'}} className="fw-bold  mb-3 text-center">{name}</h1>

        {/* Left: Functionality + description */}
        <div className="col-md-4 text-start px-4">
          {/* <h1 className="fw-bold mb-3">{name}</h1> */}
          <img src={logo} alt="" className="mb-3" style={{ width: "60px" }} />
          <h5 className="fw-bold mb-3">FUNCTIONALITY</h5>
          <p className="text-muted small">
            Modern cars are equipped with advanced features for safety,
            comfort, and entertainment, including airbags, anti-lock
            brakes, climate control, GPS navigation, and infotainment
            systems.
          </p>
          <div className="text-secondary small mt-4">01 / 05</div>
        </div>

        {/* Center: Car Image */}
        <div className="col-md-4 text-center position-relative">
          <img
            src={img}
            alt={name}
            className="img-fluid"
            style={{ maxHeight: "300px",   zIndex: 10 }}
          />
          {/* Shadow under car */}
          <div
            className="position-absolute start-50 translate-middle-x"
            style={{
              bottom: "-20px",
              width: "200px",
              height: "25px",
              backgroundColor: "rgba(0,0,0,0.2)",
              borderRadius: "50%",
              filter: "blur(10px)",
            }}
          ></div>
        </div>

        {/* Right: Stats + CTA */}
        <div className="col-md-4 text-start px-4">
          <div className="mb-4">
            <h4 className="fw-bold">{perDayRent}</h4>
            <small className="text-muted">Per Day Rent</small>
          </div>
          <div className="mb-4">
            <h4 className="fw-bold">{speed_kph} km/h</h4>
            <small className="text-muted">Top Speed</small>
          </div>
          <div className="mb-4">
            <h4 className="fw-bold">{speed_s_0_100_kph}s</h4>
            <small className="text-muted">0-100 km/h</small>
          </div>
          <div className="mb-4">
            <h4 className="fw-bold">{power_ps} PS</h4>
            <small className="text-muted">Power</small>
          </div>
          <div className="mb-4">
            <h6 className="fw-bold">{engine}</h6>
            <small className="text-muted">Engine</small>
          </div>

          <button onClick={() => navigate(`/cars/${id}`)} className="btn btn-outline-dark btn-sm rounded-pill px-4">
            VIEW IN DETAILS →
          </button>

          <button
            onClick={() => navigate(`/booking/${id}`)}
            className="btn btn-outline-dark btn-sm rounded-pill px-4 mx-2"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
    <hr />
    </>
  );
};

export default Card;