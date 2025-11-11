// Pages/AdminLogin.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Get admin data from json-server
      const res = await axios.get('https://car-rent-json.onrender.com/Admin'); 
      const admins = res.data;

      // Find matching admin
      const admin = admins.find(
        (a) =>
          a.username === formData.username &&
          a.userpassword === formData.password
      );

      if (admin) {
        // Save admin session (no password)
        sessionStorage.setItem(
          'adminData',
          JSON.stringify({
            username: admin.username
          })
        );

        navigate('/admin'); // redirect to admin dashboard
      } else {
        setError('Invalid admin username or password');
      }
    } catch (err) {
      setError('Failed to connect to server');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '400px' }}>
        <h3 className="text-center mb-3">Admin Login</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Username</label>
            <input
              className="form-control mb-3"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Password</label>
            <input
              className="form-control mb-3"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-dark w-100" type="submit">
            Login
          </button>
        </form>
        {error && (
          <p className="text-danger text-center mt-3">{error}</p>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
