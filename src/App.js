import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import TemperatureMonitor from './components/TemperatureMonitor';
import About from './components/About';
import Contact from './components/Contact';
import './App.css';

const Header = () => (
  <header className="header">
    <div className="logo">SmartHome</div>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/temperature">Temperature</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  </header>
);

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/temperature" element={<TemperatureMonitor />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;