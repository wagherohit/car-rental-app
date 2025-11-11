import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Card from './Card';

const Model = ({ searchTerm }) => {   // ✅ receive searchTerm from Navbar
  const [brands, setBrands] = useState([]);

  const getdata = async () => {
    try {
      const response = await axios.get("https://car-rent-json.onrender.com/cars");
      setBrands(response.data);
    } catch {
      console.log("error");
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  // ✅ Filter cars based on searchTerm (case-insensitive)
  const filteredCars = brands.filter((car) =>
    car.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='container-fluid bg-dark'>
      <div className='row'>
        {filteredCars.length > 0 ? (
          filteredCars.map((val, idx) => (
            <div className='col-md-12' key={idx}>
              <Card
                id={val.id}
                name={val.name}
                logo={val.logoImage}
                img={val.carImage}
                perDayRent={val.perDayRent}
                speed_kph={val.speed_kph}
                speed_s_0_100_kph={val.speed_s_0_100_kph}
                power_ps={val.power_ps}
                engine={val.engine}
              />
            </div>
          ))
        ) : (
          <h3 className="text-white text-center py-5">No cars found</h3>
        )}
      </div>
    </div>
  );
};

export default Model;
