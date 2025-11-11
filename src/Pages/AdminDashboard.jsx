// Pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';

const AdminDashboard = () => {


  const [brands, setBrands] = useState([]);
  
    const getdata = async()=>{
      try{
         const response = await axios.get("https://car-rent-json.onrender.com/cars")
     
  
      setBrands(response.data)
      
      }catch{
          console.log("error");
          
      }
  
    }
  
   useEffect(() => {
      getdata()
   }, [])

  const navigate = useNavigate();

 const handleLogout = () => {
    sessionStorage.removeItem('adminData');
    navigate('/admin-login');
  };

  const DeleteUser = async (id) => {
    // filtered data
    const result = brands.filter((car) => car.id !== id);
    setBrands(result);

    await axios.delete(`https://car-rent-json.onrender.com/cars/${id}`);
  };

  return (
   <>
    <div className="p-6 text-center">
      <h1 className=" font-bold">Admin Dashboard</h1>
      <button
        className="btn btn-dark rounded"
        onClick={handleLogout}
      >
        Logout
      </button>

      <div className="mt-3">
        <button
          className="btn btn-dark"
          onClick={() => navigate("/admin/add-car")}
        >
          ➕ Add New Car
        </button>
      </div>
    </div>

    {/* ************************************ */}

    <div className="container my-4">
      <h2 className="mb-4 text-center fw-bold">Car Details</h2>
      <table className="table table-striped table-bordered align-middle text-center">
        <thead className="table-dark">
          <tr>
            <th>Logo</th>
            <th>Name</th>
            <th>Image</th>
            <th>Per Day Rent</th>
            <th>Top Speed</th>
            <th>0-100 km/h</th>
            <th>Power (PS)</th>
            <th>Engine</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {brands.map((car) => (
            <tr key={car.id}>
              <td>
                <img
                  src={car.logoImage}
                  alt={car.brand}
                  style={{ width: "60px" }}
                />
              </td>
              <td className="fw-bold">{car.name}</td>
              <td>
                <img
                  src={car.carImage}
                  alt={car.name}
                  style={{ width: "100px", borderRadius: "8px" }}
                />
              </td>
              <td>{car.perDayRent}</td>
              <td>{car.speed_kph} km/h</td>
              <td>{car.speed_s_0_100_kph} s</td>
              <td>{car.power_ps} PS</td>
              <td>{car.engine}</td>
              <td><button onClick={() =>
                      window.confirm("Are You Sure ? ")
                        ? DeleteUser(car.id)
                        : null
                    }   className='btn btn-danger'>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
   
   </>
  );
};

export default AdminDashboard;
