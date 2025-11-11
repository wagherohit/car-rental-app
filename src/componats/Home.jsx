import React, { useState,useEffect } from 'react'
import axios from "axios";
import './Home.css'
import Booking from './Booking';
import ServicePage from '../section/ServicePage';
import WhyChooseUs from '../section/WhyChooseUs';
import CarLights from '../section/CarLights';
import { useNavigate } from 'react-router-dom';

const Home = () => {

    const navigate = useNavigate();

const handleExploreClick = () => {
  navigate('/model'); // This should match the route path for your Model page
};



      const [vehicles, setVehicles] = useState([]);

   const [selectedCategory, setSelectedCategory] = useState("car");
    const [currentIndex, setCurrentIndex] = useState(0);
  
    useEffect(() => {
    axios.get(`https://car-rent-json.onrender.com/vehicles?type=${selectedCategory}`)
      .then((res) => {
        setVehicles(res.data);
        setCurrentIndex(0);
      })
      .catch((err) => console.error(err));
  }, [selectedCategory]);

  const handleNext = () => {
    if (vehicles.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % vehicles.length);
    }
  };

  return (
   <>
   <div className='container' id='Home'>
    <div className='row'>
        <div className='col-md-6'>
            <div className='section'>
                <button onClick={() =>  setSelectedCategory("car")}  className={`btn btn-outline-dark border-0 ${selectedCategory === "car" ? "active" : ""}`}><i className="fa-solid fa-car"></i></button>
                <button onClick={() =>  setSelectedCategory("bus")} className={`btn btn-outline-dark border-0 ${selectedCategory === "bus" ? "active" : ""}`}><i className="fa-solid fa-bus"></i></button>
                <button onClick={() =>   setSelectedCategory("cycle")}  className={`btn btn-outline-dark border-0 ${selectedCategory === "cycle" ? "active" : ""}`}><i className="fa-solid fa-bicycle"></i></button>
                <button onClick={() =>  setSelectedCategory("bike")} className={`btn btn-outline-dark border-0 ${selectedCategory === "bike" ? "active" : ""}`}><i className="fa-solid fa-motorcycle"></i></button>
            </div>
            {
                vehicles.length > 0 && (
                   <>
                    <div className='row'>
                <div className='col-6 p-5'>
                   <h6 className='fw-bold'>SEE+ <br />8PERFORMANCE</h6>
                   <p className='fw-100 mt-3'>THE CULINAN'S <br />TWIN-TURBO V-12</p>
                </div>
                <div className='col-6 '>
                    <div className='card border-0'>
                        <div className='card-tittle p-3'>                    
                                <button className='btn btn-light'>+CULLINAN</button>
                        </div>
                        <div className='card-body'>
                            <p>RENT RR/D</p>
                            <h1>{vehicles[currentIndex].price}</h1>

                        </div>
                        <div className='d-flex justify-content-between p-4'>
                             <button className='btn'><i className="fa-solid fa-eye"></i></button>
                            <div>
                                <button onClick={handleNext} className='btn'><i className="bi bi-arrow-right-circle-fill"></i></button>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
            <div className="image-box">
              <img className='img-fluid' src={vehicles[currentIndex].img} alt="" />
             </div>

                   
                   </>
                )
            }

        </div>

        <div className='col-md-6 mt-5 custom-section'>
            <p>___________Statement That Few Vehicles can Match!</p>
            <div className='header mt-5 text-end'>
                <h1>Rent Car In Worldwide</h1>   
            </div>
             <div className='mt-5'>
                <p className='text-end fw-400'>Just fast  and elegant Style</p>
                <p className="text-sm-end fw-bold">2023 for Comprehensive cover-up 22% year earlier</p>
                <p className="text-md-end fw-bold">9Q@2022 abd the highest since the abi started</p>
               <p className="text-lg-end fw-bold">collecting data(2024)</p>

             </div>
             <div className='text-center '>
                <button onClick={handleExploreClick}  className='btn btn-dark px-5 ' >Explore Now<i className="bi bi-arrow-up-right-circle-fill m-2"></i></button>
                <button className='btn btn-outline-dark px-5 m-4'>Watch Video <i className="bi bi-play-circle-fill m-2"></i></button>
             </div>

           

        </div>
    </div>
   </div>
    <ServicePage/>
    <WhyChooseUs/>
    <CarLights/>

   </>
  )
}

export default Home