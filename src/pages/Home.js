import React from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/back.jpg'; // ✅ Correct path
import '../styles/Home.css';

const Home = () => (
  <div
    className="home-container"
    style={{
      backgroundImage: `url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      height: '100vh',
    }}
  >
    <div className="overlay">
      <div className="content-box">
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
    </div>
  </div>
);

export default Home;
