import axios from "axios";
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const Booking = () => {
  const [car, setCar] = useState(null);
  const [days, setDays] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    startDate: "",
    endDate: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCarData = async () => {
      try {
        const res = await axios.get(`https://car-rent-json.onrender.com/cars/${id}`);

        // Parse/clean per-day rent (handles strings like "$1,000", "₹ 500", "1000")
        const rawRent = res.data?.perDayRent ?? 0;
        const cleaned = String(rawRent).replace(/[^0-9.-]+/g, "");
        const perDayNum = parseFloat(cleaned);

        setCar({ ...res.data, perDayRent: isNaN(perDayNum) ? 0 : perDayNum });
      } catch (err) {
        console.error("Error fetching car data:", err);
        setCar(null);
      }
    };
    fetchCarData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newForm = { ...form, [name]: value };
    setForm(newForm);

    // Recalculate days whenever either date changes
    if (newForm.startDate && newForm.endDate) {
      const start = new Date(newForm.startDate);
      const end = new Date(newForm.endDate);

      const msPerDay = 1000 * 60 * 60 * 24;
      const diffMs = end - start;
      const diffDays = Math.ceil(diffMs / msPerDay);

      setDays(diffDays > 0 ? diffDays : 0);
    } else {
      setDays(0);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!car) return;

    if (days <= 0) {
      alert("Please select a valid date range (end date must be after start date).");
      return;
    }

    const perDay = Number(car.perDayRent) || 0;
    const bookingData = {
      ...form,
      carId: car.id,
      carName: car.name,
      brand: car.brand,
      rentPerDay: perDay,
      totalRent: perDay * days,
      days,
      status: "Active"
    };

    try {
      await axios.post("https://car-rent-json.onrender.com/bookings", bookingData);
      // ✅ Success state pass kar rahe hai
      navigate("/bookings", { state: { success: true } });
    } catch (err) {
      console.error("Error saving booking:", err);
      alert("Could not save booking. See console for details.");
    }
  };

  if (!car) {
    return <h2 className="text-center mt-4">Car not found</h2>;
  }

  const perDayDisplay = Number(car.perDayRent) || 0;
  const total = perDayDisplay * days;

  return (
    <div className="container mt-5">
      <div className="row g-4">
        {/* Car Summary */}
        <div className="col-md-5">
          <div className="card shadow-lg p-3 rounded-4">
            <img
              src={
                car.carImage && String(car.carImage).startsWith("data:image")
                  ? car.carImage
                  : `/${car.carImage}`
              }
              alt={car.name}
              className="img-fluid rounded-3 mb-3"
            />
            <h4 className="fw-bold">{car.name}</h4>
            <p className="text-muted">{car.brand}</p>
            <h5 className="fw-bold">${perDayDisplay}/day</h5>

            {days > 0 ? (
              <div className="alert alert-success mt-3 rounded-pill text-center">
                Total Rent: <b>${total.toFixed(2)}</b> for {days} day
                {days > 1 ? "s" : ""}
              </div>
            ) : (
              <div className="text-muted mt-2">
                Select start and end date to see total rent
              </div>
            )}
          </div>
        </div>

        {/* Booking Form */}
        <div className="col-md-7">
          <div className="card shadow-lg p-4 rounded-4">
            <h3 className="fw-bold mb-4">Book This Car</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Start Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">End Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-dark w-100 rounded-pill">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
