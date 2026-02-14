import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../../component/Navbar/navbar.css';

const Nav = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    setTimeout(() => {
      localStorage.removeItem('user');
      navigate('/');
    }, 1500);
    
  };

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const profileInitial = user
    ? (user.username ? user.username[0] : user.email[0]).toUpperCase()
    : '';

  return (
    <nav className='navbar'>
      <h2 className='logo'>
        <NavLink to='/home'>
          <p>AI</p> Powered Resume Analyzer
        </NavLink>
      </h2>

      <ul>
        <li><NavLink to='/home'>Home</NavLink></li>
        <li><NavLink to='/About'>About</NavLink></li>

        {user ? (
          <li className='profile-container'>
            <div className='profile-btn' onClick={toggleDropdown}>
              {profileInitial}
            </div>
            {dropdownOpen && (
              <div className='profile-dropdown'>
                <p><strong>{user.username}</strong></p>
                <p>{user.email}</p>
                <button onClick={handleLogout}>Sign Out</button>
              </div>
            )}
          </li>
        ) : (
          <li><NavLink to='/Login'>Login</NavLink></li>
        )}
      </ul>
    </nav>
  );
};

export default Nav;
