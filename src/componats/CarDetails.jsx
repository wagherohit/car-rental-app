import axios from "axios";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./CarDetails.css";

const CarDetails = () => {
  const [car, setCar] = useState(null);
  const { id } = useParams(); 

  useEffect(() => {
    const fetchCarData = async () => {
      try {
        const res = await axios.get(`https://car-rent-json.onrender.com/cars/${id}`);
        console.log(res.data)
       

        setCar(res.data);
            

      } catch (err) {
        console.error("Error fetching car data:", err);
        setCar(null);
      }
    };

    fetchCarData();
  }, [id]);

  if (!car) {
    return <h2 className="text-center mt-4">Car not found</h2>;
  }

  return (
    <>
      <div className="col-md-12 text-center">
        <h1 className="fw-bold">Why Choose Us</h1>
        <p className="fw-bold">________We Provide You Best Service in Your Life</p>
      </div>
      <div className="car-connector-container mt-5">
        <div className="mt-5">
          <img src={
    car.carImage.startsWith("data:image")
      ? car.carImage                
      : `/${car.carImage}`          
  } alt="Car" className="img-fluid mt-5" />

          <div className="label label-1">Easier Rent on Your Budget</div>
          <div className="label label-2">The Best Extended Auto Warranties</div>
          <div className="label label-3">Most Flexible Payment Plans</div>
          <div className="label label-4">Your Choice of Mechanic</div>
          <div className="label label-5">Roadside Assistance 24/7</div>
          <div className="label label-6">Competitive Pricing</div>
        </div>
      </div>

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-3 border-end">
            <h1 className="fw-bold">
              {car.speed_kph} <span className="text-uppercase fs-5">kph</span>
            </h1>
            <p className="fw-700">Maximum Speed</p>
          </div>
          <div className="col-md-3 border-end">
            <h1 className="fw-bold">
              {car.speed_s_0_100_kph} <span className="text-uppercase fs-5">s</span>
            </h1>
            <p>0-100 km/h</p>
          </div>
          <div className="col-md-3 border-end">
            <h1 className="fw-bold">
              {car.power_ps} <span className="text-uppercase fs-5">ps</span>
            </h1>
            <p>Power</p>
          </div>
          <div className="col-md-3 border-end">
            <h1 className="fw-bold">
              {car.engine} <span className="text-uppercase fs-5">cc</span>
            </h1>
            <p>Engine</p>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <h1 className="fw-bold">{car.name}</h1>
        {/* <p>{car.perDayRent}</p> */}
        {/* <button className="btn btn-dark fw-bold">Rent Now</button> */}
      </div>
    </>
  );
};

export default CarDetails;
