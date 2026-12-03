
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/home" className="logo">My Blog</Link>
      <div>
        <Link to="/home">Home</Link>
        {/* Tell the login page which page the user came from */}
        <Link to="/login" state={{ from: location.pathname }}>Admin</Link>
      </div>
    </nav>
  );
};

export default Navbar;
