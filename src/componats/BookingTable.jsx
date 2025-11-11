import axios from "axios";
import React, { useEffect, useState } from "react";

const BookingTable = () => {
  const [bookings, setBookings] = useState([]);

  // ✅ Format date for better readability
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ✅ Status badge styling
  const getBadgeClass = (status) => {
    switch (status) {
      case "Active":
        return "bg-success";
      case "Upcoming":
        return "bg-warning text-dark";
      case "Completed":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  // ✅ Fetch bookings + cars and update statuses
  const fetchBookings = async () => {
    try {
      const [bookingRes, carRes] = await Promise.all([
        axios.get("https://car-rent-json.onrender.com/bookings"),
        axios.get("https://car-rent-json.onrender.com/cars"),
      ]);

      const cars = carRes.data;
      const today = new Date();

      const updateRequests = []; // store API calls
      const updatedBookings = [];

      for (const b of bookingRes.data) {
        const start = new Date(b.startDate);
        const end = new Date(b.endDate);

        let newStatus = b.status;

        if (end < today) {
          newStatus = "Completed";
          // delete completed booking
          updateRequests.push(
            axios.delete(`https://car-rent-json.onrender.com/bookings/${b.id}`)
          );
          continue; // skip adding to table
        } else if (start > today) {
          newStatus = "Upcoming";
        } else {
          newStatus = "Active";
        }

        if (newStatus !== b.status) {
          updateRequests.push(
            axios.patch(`https://car-rent-json.onrender.com/bookings/${b.id}`, {
              status: newStatus,
            })
          );
        }

        // 🔗 Find car details
        const car = cars.find((c) => String(c.id) === String(b.carId));

        updatedBookings.push({
          ...b,
          carName: car?.name || b.carName,
          brand: car?.brand || b.brand,
          carImage: car?.carImage || "",
          status: newStatus,
        });
      }

      // ✅ Fire all updates in parallel
      if (updateRequests.length > 0) {
        await Promise.all(updateRequests);
      }

      setBookings(updatedBookings);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  useEffect(() => {
    fetchBookings();

    // ✅ Auto-refresh every 1 minute
    const interval = setInterval(fetchBookings, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">All Bookings</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-striped text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Car</th>
              <th>Brand</th>
              <th>Car Image</th>
              <th>Days</th>
              <th>Total Rent</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center">
                  No Active/Upcoming Bookings
                </td>
              </tr>
            ) : (
              bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.name}</td>
                  <td>{b.email}</td>
                  <td>{b.carName}</td>
                  <td>{b.brand}</td>
                  <td>
                    {b.carImage ? (
                      <img
                        src={
                          b.carImage.startsWith("data:image")
                            ? b.carImage
                            : `/${b.carImage}`
                        }
                        alt={b.carName}
                        style={{
                          width: "80px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td>{b.days}</td>
                  <td>${b.totalRent}</td>
                  <td>{formatDate(b.startDate)}</td>
                  <td>{formatDate(b.endDate)}</td>
                  <td>
                    <span className={`badge ${getBadgeClass(b.status)}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingTable;
