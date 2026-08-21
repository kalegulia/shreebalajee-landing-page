import React, { useEffect, useRef, useState } from 'react'
import './navbar.css';
import TopBar from '../topbar/TopBar';
import logo from "../../img/logo.png";
import { Offcanvas } from 'bootstrap';

const Navbar = () => {
   const menuBtnRef = useRef(null);
    const [menuActive, setMenuActive] = useState(false);
    // const [showChat, setShowChat] = useState(false);
  
    // Handle menu button click
    const toggleMenu = () => {
      setMenuActive(!menuActive);
    };
  
    // Close menu after clicking a nav link
    const closeMenu = () => {
      setMenuActive(false);
    };
  
    useEffect(() => {
      const menuBtn = menuBtnRef.current;
      if (menuBtn) {
        menuBtn.addEventListener("click", toggleMenu);
      }
      return () => {
        if (menuBtn) {
          menuBtn.removeEventListener("click", toggleMenu);
        }
      };
    }, [menuActive]);
  
 useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header");
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* <TopBar /> */}

      <nav className="navbar navbar-expand-lg">
        <div className="container">
          {/* <a className="navbar-brand me-auto" href="#home">
            <img style={{ width: "180px", height: "70px" }} src={logo} alt="Logo" data-aos="zoom-in" />
          </a> */}
            <div ref={menuBtnRef} className={`menu_btn ${menuActive ? "active" : ""}`}>
          
        </div>
          {/* Offcanvas Menu */}
          <div className={`navigation_main ${menuActive ? "active" : ""}`}>
            <div className="navigation_item">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                <li className="nav-item">
                  <a className="nav-link mx-lg-2" href="#home" onClick={closeMenu}>Home</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link mx-lg-2" href="#about" onClick={closeMenu}>About Us</a>
                </li>
                {/* <li className="nav-item">
                  <a className="nav-link mx-lg-2" href="#courses" onClick={closeMenu}>Courses</a>
                </li> */}
                <li className="nav-item">
                  <a className="nav-link mx-lg-2" href="#TopCategories" onClick={closeMenu}>Programs</a>
                </li>
                  <li className="nav-item">
                  <a className="nav-link mx-lg-2" href="#Events" onClick={closeMenu}>Stories</a>
                </li>
                <li className="nav-item">
                  <a href="#footer" className="nav-link mx-lg-2">Contact Us</a>
                </li>
                 <div className="btn">
                    <a href="https://u.payu.in/trCS6yHpzdfu" >
                      Donate Us
                    </a>
                  </div>
              </ul>
            </div>
          </div>
          {/* Contact Button & Toggler */}
          {/* <a href="#footer" className="contact__head__btn">Contact Us</a> */}

          {/* <button
            className="navbar-toggler pe-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button> */}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
