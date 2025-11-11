import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [userpass, setUserpass] = useState('');
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState(null); // base64
  const [preview, setPreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !userpass || !profileImage) {
      setError('All fields are required!');
      return;
    }

    try {
      // Check if username already exists
      const res = await axios.get('https://car-rent-json.onrender.com/Users');
      const users = res.data;
      const userExists = users.some(u => u.username === username);
      if (userExists) {
        setError('Username already exists!');
        return;
      }

      // Post new user
      const newUser = {
        username,
        userpass,
        profile: profileImage
      };

      await axios.post('https://car-rent-json.onrender.com/Users', newUser);

      navigate('/login'); // redirect to login page
    } catch (err) {
      setError('Failed to register. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="card shadow-sm p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h3 className="text-center mb-4">Sign Up</h3>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-center">
            <img
              src={preview || "https://via.placeholder.com/100"}
              alt="Profile Preview"
              className="rounded-circle mb-2"
              style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={handleImageChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-control"
              placeholder="Enter username"
            />
          </div>

          <div className="mb-3 position-relative">
            <label className="form-label">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={userpass}
              onChange={(e) => setUserpass(e.target.value)}
              className="form-control"
              placeholder="Enter password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="btn btn-sm btn-outline-secondary position-absolute top-0 end-0 me-2"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button type="submit" className="btn btn-dark w-100 mt-3">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-3">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-primary"
            style={{ cursor: 'pointer' }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
