import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css'; // ✅ Correct path

const Home = () => (
  <div className="home-container">
    <h1>📊 Excel Visualizer Pro</h1>
    <p>Upload Excel files and create beautiful interactive charts!</p>

    <div className="home-buttons">
      <Link to="/register">
        <button className="register-btn">Register</button>
      </Link>
      <Link to="/login">
        <button className="login-btn">Login</button>
      </Link>
    </div>
  </div>
);

export default Home;
