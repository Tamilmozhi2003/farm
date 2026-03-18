import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function login() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
      style={{background: "linear-gradient(45deg, #25dd50ff, #3395c0ff)"}}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
    FARMORA
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
                              <li className="nav-item mx-2">
                                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                              </li>
                           <li className="nav-item mx-2">
                                <Link to="/Products" className="nav-link text-black d-flex align-items-center">Fertilizers</Link>
                              </li>
                              <li className="nav-item mx-2">
                                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                              </li>
                              
                               <li className="nav-item mx-2">
                                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                              </li>
              <li className="nav-item mx-2  mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
    
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
 
 <section className="py-5">
      
      <div className="container d-flex justify-content-center align-items-center">
        
        <div 
          className="card shadow-lg p-4 border-0" 
          style={{ width: "370px", borderRadius: "15px" }}
        >
          
          {/* Title */}
          <h3 className="text-center fw-bold mb-3 text-success">
            🌾 Farm Supply Login
          </h3>

          <p className="text-center text-muted mb-4">
            Access your farming essentials
          </p>

          <form>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold">📧 Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div className="mb-2">
              <label className="form-label fw-semibold">🔒 Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
              />
            </div>

            {/* Forgot Password */}
            <div className="text-end mb-3">
              <a href="#" className="text-decoration-none text-success small">
                Forgot Password?
              </a>
            </div>

            {/* Button */}
            <div className="d-grid mb-3">
              <Link to="/sign"
                className="btn text-white fw-bold"
                style={{
                  background: "linear-gradient(45deg, #28a745, #629eb8ff)",
                  border: "none",
                }}
              >
                Login
              </Link>
            </div>

            {/* Register */}
            <p className="text-center small">
              New to Farm Supply?{" "}
              <Link to="/register" className="text-success fw-semibold">
                Create Account
              </Link>
            </p>

          </form>
        </div>
      </div>
    </section>



<footer class="text-light pt-5 pb-3"  style={{ backgroundColor: 'hsla(130, 86%, 14%, 1.00)' }}>

      
      <div className="container">
        <div className="row">

          
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold text-success">🌾 FARMORA</h4>
            <p className="text-white">
              Providing quality seeds, tools, and farming essentials 
              to help farmers grow better and smarter.
            </p>
          </div>


          <div className="col-md-2 mb-4">
  <h6 className="fw-bold">Quick Links</h6>
  
  <ul className="list-unstyled">
    <li>
      <Link to="/" className="text-decoration-none text-light">
        Home
      </Link>
    </li>

    <li>
      <Link to="/products" className="text-decoration-none text-light">
        Fertilizer
      </Link>
    </li>

    <li>
      <Link to="/About" className="text-decoration-none text-light">
        About
      </Link>
    </li>

    <li>
      <Link to="/Contact" className="text-decoration-none text-light">
        Get in touch
      </Link>
    </li>
  </ul>
</div>

          
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Categories</h6>
            <ul className="list-unstyled">
              <li>Seeds 🌱</li>
              <li>Fertilizers 🌿</li>
              <li>Tools 🔧</li>
              <li>Irrigation 💧</li>
            </ul>
          </div>

        
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Subscribe</h6>
            <p className="text-whitesmall">
              Get latest updates on farming products
            </p>
            <input
              type="email"
              className="form-control mb-2"
              placeholder="Enter email"
            />
            <button className="btn btn-success w-100">
              Subscribe
            </button>
          </div>

        </div>

        <hr className="border-light" />

       
        
          
          <p className="mb-0 small">
            © 2026 Farmora | All Rights Reserved
          </p>

     
          <div className="mt-2 mt-md-0">
            <a href="#" className="text-light me-3">🌐</a>
            <a href="#" className="text-light me-3">📘</a>
            <a href="#" className="text-light me-3">📸</a>
          </div>

        </div>
      
    </footer>
      </>
  );
}

export default login;