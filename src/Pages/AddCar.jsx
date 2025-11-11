import axios from "axios";
import React, { useState } from "react";

const AddCarForm = () => {

    const [name, setName] = useState("")
    const [carImage, setCarImage] = useState(null)
    const [brand, setBrand] = useState("")
    const [logoImage, setLogoImage] = useState("")
    const [perDayRent, setPerDayRent] = useState("")
    const [speed_kph, setSpeed_kph] = useState("")
    const [speed_s_0_100_kph, setSpeed_s_0_100_kph] = useState("")
    const [power_ps, setPower_ps] = useState("")
    const [engine, setEngine] = useState("")


    const handleCarImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setCarImage(reader.result); // base64 string set hoga
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };



    const saveForm = async(e)=>{
        e.preventDefault();
        const data = {name,carImage,brand,logoImage,perDayRent,speed_kph,speed_s_0_100_kph,power_ps,engine}


  try{
      const response = await axios.post('https://car-rent-json.onrender.com/cars',data)
      console.log('data sent sucssesfully',response.data)

      setName(''),
      setCarImage('')
      setBrand('')
      setLogoImage('')
      setPerDayRent('')
      setSpeed_kph('')
      setSpeed_s_0_100_kph('')
      setPower_ps('')
      setEngine('')

  }
  catch(error){
       console.log('getting error',error)
  }


        

    }
  return (
    <div className="container mt-5">
      <div
        className="card shadow-lg border-0 rounded-4 p-4 mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <h2 className="text-center fw-bold mb-4">Add New Car</h2>

        <form onSubmit={saveForm}>
          {/* Car Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Car Name</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e)=> setName(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter car name"
            />
          </div>

          {/* Car Image */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Car Image (local)</label>
            <input
              type="file"
              accept="image/*"
              name="carImage"
            //   value={carImage}
             onChange={handleCarImage}
              className="form-control rounded-pill"
            />
          </div>

          {/* Brand */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Brand</label>
            <input
              type="text"
              name="brand"
              value={brand}
              onChange={(e)=> setBrand(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter brand name"
            />
          </div>

          {/* Logo Image */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Logo Image (URL)</label>
            <input
              type="text"
              name="logoImage"
              value={logoImage}
              onChange={(e)=> setLogoImage(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter logo URL"
            />
          </div>

          {/* Per Day Rent */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Per Day Rent (€)</label>
            <input
              type="text"
              name="perDayRent"
              value={perDayRent}
              onChange={(e)=> setPerDayRent(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter rent per day"
            />
          </div>

          {/* Speed */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Top Speed (kph)</label>
            <input
              type="number"
              name="speed_kph"
              value={speed_kph}
              onChange={(e)=> setSpeed_kph(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter top speed"
            />
          </div>

          {/* 0-100 Speed */}
          <div className="mb-3">
            <label className="form-label fw-semibold">0-100 kph (sec)</label>
            <input
              type="number"
              step="0.1"
              name="speed_s_0_100_kph"
              value={speed_s_0_100_kph}
              onChange={(e)=> setSpeed_s_0_100_kph(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter acceleration time"
            />
          </div>

          {/* Power */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Power (PS)</label>
            <input
              type="number"
              name="power_ps"
              value={power_ps}
              onChange={(e)=> setPower_ps(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter power"
            />
          </div>

          {/* Engine */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Engine</label>
            <input
              type="text"
              name="engine"
              value={engine}
              onChange={(e)=> setEngine(e.target.value)}
              className="form-control rounded-pill"
              placeholder="Enter engine details"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn btn-dark w-100 mt-3 rounded-pill fw-bold"
          >
            Save Car
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCarForm;
