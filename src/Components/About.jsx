import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image4 from "../assets/images/a1.jpg";

function About() {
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
<section class="py-5">
<div class="container">


<div class="text-center mb-5">
<h2 class="fw-bold">🌾 About Our Farm Store</h2>
<p class="text-muted">
Providing quality agricultural supplies to support farmers and modern farming.
</p>
</div>

<div class="row align-items-center mb-5">

<div class="col-md-6">
<img src={image4}
class="img-fluid rounded shadow"/>
</div>

<div class="col-md-6">
<h4 class="fw-bold">Who We Are</h4>
<p>Welcome to our Farm Supply Store, your trusted destination for high-quality agricultural products. We provide everything farmers need, from seeds and fertilizers to tools and irrigation systems, 
  helping you achieve better growth and higher yields.</p>
<p>
We are a trusted farm supply store offering a wide range of agricultural products 
including seeds, fertilizers, tools, and irrigation systems. Our goal is to help 
farmers achieve better productivity and sustainable farming practices.
</p>
</div>

</div>


<div class="row text-center mb-5">

<div class="col-md-6">
<div class="card shadow p-4 border-0" style={{ backgroundColor: "#d3e7edff" }}>
<h5 class="fw-bold">🌱 Our Mission</h5>
<p>
To provide high-quality farm supplies at affordable prices and support farmers 
with reliable products and services.
</p>
</div>
</div>

<div class="col-md-6 mt-2">
<div class="card shadow p-4 border-0" style={{ backgroundColor: "#d3e7edff" }}>
<h5 class="fw-bold">🌍 Our Vision</h5>
<p>
To become a leading agricultural supplier by promoting modern, eco-friendly, 
and efficient farming solutions.
</p>
</div>
</div>

</div>


<div class="text-center mb-4">
<h3 class="fw-bold">Why Choose Us?</h3>
</div>

<div class="row g-4 text-center">

<div class="col-md-3">
<div class="p-3 shadow rounded">
<h5>🌾 Quality Products</h5>
<p class="small">We provide tested and reliable farm supplies.</p>
</div>
</div>

<div class="col-md-3">
<div class="p-3 shadow rounded">
<h5>💰 Affordable Prices</h5>
<p class="small">Best prices for farmers and bulk buyers.</p>
</div>
</div>

<div class="col-md-3">
<div class="p-3 shadow rounded">
<h5>🚚 Fast Delivery</h5>
<p class="small">Quick and safe delivery to your location.</p>
</div>
</div>

<div class="col-md-3">
<div class="p-3 shadow rounded">
<h5>📞 Customer Support</h5>
<p class="small">Friendly support for all your needs.</p>
</div>
</div>

</div>

</div>
</section>
<section class="py-5">
<div class="container">


<div class="text-center mb-5">
<h2 class="fw-bold">🌟 Our Professional Services</h2>
<p class="text-muted">
We provide complete agricultural solutions to support modern farming.
</p>
</div>


<div class="row g-4">


<div class="col-md-4">
<div class="card h-100 shadow border-0 p-4 text-center"style={{ backgroundColor: "#edd3e0ff" }}>
<div class="fs-1 mb-3">🌾</div>
<h5 class="fw-bold">Quality Seed Supply</h5>
<p class="small">
Certified hybrid and organic seeds for better yield and growth.
</p>
</div>
</div>


<div class="col-md-4">
<div class="card h-100 shadow border-0 p-4 text-center"style={{ backgroundColor: "#edd3e0ff" }}>
<div class="fs-1 mb-3">🌿</div>
<h5 class="fw-bold">Fertilizers & Crop Care</h5>
<p class="small">
Organic fertilizers, pesticides, and plant boosters for healthy crops.
</p>
</div>
</div>


<div class="col-md-4">
<div class="card h-100 shadow border-0 p-4 text-center"style={{ backgroundColor: "#edd3e0ff" }}>
<div class="fs-1 mb-3">🚜</div>
<h5 class="fw-bold">Farm Tools & Machinery</h5>
<p class="small">
Durable tools and modern equipment for efficient farming.
</p>
</div>
</div>


<div class="col-md-4">
<div class="card h-100 shadow border-0 p-4 text-center"style={{ backgroundColor: "#edd3e0ff" }}>
<div class="fs-1 mb-3">💧</div>
<h5 class="fw-bold">Irrigation Solutions</h5>
<p class="small">
Drip and sprinkler systems for efficient water management.
</p>
</div>
</div>


<div class="col-md-4">
<div class="card h-100 shadow border-0 p-4 text-center"style={{ backgroundColor: "#edd3e0ff" }}>
<div class="fs-1 mb-3">🧪</div>
<h5 class="fw-bold">Soil Testing & Advisory</h5>
<p class="small">
Expert advice and soil testing for better crop planning.
</p>
</div>
</div>


<div class="col-md-4 mx-auto">
<div class="card h-100 shadow border-0 p-4 text-center"style={{ backgroundColor: "#edd3e0ff" }}>
<div class="fs-1 mb-3">📞</div>
<h5 class="fw-bold">Customer Support</h5>
<p class="small">
Friendly support to guide farmers in choosing the right products.
</p>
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

export default About;