import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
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
               
      
              <li className="nav-item mx-2 mb-2 px-2">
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

<section class="contact-section py-5">
<div class="container">


<div class="text-center mb-5">
<h2 class="fw-bold">📞 Contact Us</h2>
<p class="text-muted">
We’re here to help you with all your farming needs.
</p>
</div>

<div class="row g-4">


<div class="col-md-4">
<div class="card contact-card p-4 shadow border-0"style={{ backgroundColor: "#ade0c8ff" }}>

<div class="mb-4">
<div class="contact-icon">📍</div>
<h6 class="fw-bold">Address</h6>
<p class="small">123 Farm Road, Tamil Nadu, India</p>
</div>

<div class="mb-4">
<div class="contact-icon">📞</div>
<h6 class="fw-bold">Phone</h6>
<p class="small">+91 98765 43210</p>
</div>

<div>
<div class="contact-icon">📧</div>
<h6 class="fw-bold">Email</h6>
<p class="small">support@farmstore.com</p>
</div>

</div>
</div>

<div class="col-md-8">
<div class="card contact-card p-4 shadow border-0" style={{ backgroundColor: "#ade0c8ff" }}>

<form>

<div class="row">
<div class="col-md-6 mb-3">
<input type="text" class="form-control" placeholder="first Name" required/>
</div>

<div class="col-md-6 mb-3">
<input type="text" class="form-control" placeholder="last name" required/>
</div>
</div>

<div class="mb-3">
<input type="email" class="form-control" placeholder="Email"/>
</div>

<div class="mb-3">
<input type="text" class="form-control" placeholder="Subject"/>
</div>

<div class="mb-3">
<textarea class="form-control" rows="6" placeholder="Your Message"></textarea>
</div>

<button class="btn btn-custom px-4">Send Message</button>

</form>

</div>
</div>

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

export default Contact;