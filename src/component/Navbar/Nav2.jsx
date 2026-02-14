import React from 'react'
import '../../component/Navbar/navbar2.css'
import { NavLink, useNavigate } from 'react-router-dom'

const Nav = () => {
  
  const navigate = useNavigate();

  const delayedNavigate = (path) => {
    setTimeout(() => {
      navigate(path);
    }, 1500); // 1.5 seconds delay
  };

  return (
    <>
      <nav className='navbar2'>
        
        {/* Brand Logo */}
        <div className="logo2">
          <NavLink to='/'>
            <span className="ai-block">AI</span>
            <span className="brand-text">Powered Resume Analyzer</span>
          </NavLink>
        </div>

        {/* Navigation Links */}
        <ul className="nav-links2">
          <li>
            <button 
              className="link-btn"
              onClick={() => delayedNavigate('/Login')}
            >
              Login
            </button>
          </li>

          <li>
            <button 
              className="link-btn signup-btn"
              onClick={() => delayedNavigate('/Signup')}
            >
              Sign up
            </button>
          </li>
        </ul>

      </nav>
    </>
  )
}

export default Nav
