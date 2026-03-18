import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image1 from "../assets/images/p1.jpg";
import image2 from "../assets/images/p2.jpg";
import image3 from "../assets/images/p3.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

 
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
<h2 class="text-center mb-4">Featured Products</h2>

<div class="row g-4">

<div class="col-md-4">
<div class="card shadow" style={{ backgroundColor: "#d9c7e4ff" }}>
<img src={image1} class="card-img-top"/>
<div class="card-body text-center">
<h5>Hybrid Seeds</h5>
<p>High yield quality seeds</p>
<button class="btn btn-success">Buy</button>
</div>
</div>
</div>

<div class="col-md-4">
<div class="card shadow" style={{ backgroundColor: "#d9c7e4ff" }}>
<img src={image2} class="card-img-top"/>
<div class="card-body text-center">
<h5>Organic Fertilizer</h5>
<p>Eco-friendly farming solution</p>
<button class="btn btn-success">Buy</button>
</div>
</div>
</div>

<div class="col-md-4">
<div class="card shadow" style={{ backgroundColor: "#d9c7e4ff" }}>
<img src={image3} class="card-img-top"/>
<div class="card-body text-center">
<h5>Farm Tools</h5>
<p>Durable agricultural tools</p>
<button class="btn btn-success">Buy</button>
</div>
</div>
</div>

</div>
</div>
</section>
<section class="py-5">
<div class="container text-center">

<h2 class="mb-3 fw-bold">🛒 Our Products</h2>
<p class="text-muted mb-5">
Explore our wide range of high-quality farm supplies at affordable prices.
</p>

<div class="row g-4">


<div class="col-md-3">
<div class="card product-card shadow p-4 border-0" style={{ backgroundColor: "#edddd3ff" }}>
<div class="product-icon mb-3 fs-3">
  <i class="bi bi-tree"></i>
</div>
<h5 class="fw-bold">Hybrid Seeds</h5>
<p class="small">High-yield seeds for better crop production.</p>
<p class="price">₹250 / pack</p>

</div>
</div>


<div class="col-md-3">
<div class="card product-card shadow p-4 border-0" style={{ backgroundColor: "#edddd3ff" }}>
<div class="product-icon mb-3 fs-3">
  <i class="bi bi-flower1"></i>
</div>
<h5 class="fw-bold">Organic Fertilizer</h5>
<p class="small">Improves soil health naturally.</p>
<p class="price">₹500 / bag</p>

</div>
</div>


<div class="col-md-3">
<div class="card product-card shadow p-4 border-0" style={{ backgroundColor: "#edddd3ff" }}>
<div class="product-icon mb-3 fs-3">
  <i class="bi bi-wrench-adjustable"></i>
</div>
<h5 class="fw-bold">Farm Tools Kit</h5>
<p class="small">Durable tools for daily farming work.</p>
<p class="price">₹1200 / set</p>
</div>
</div>


<div class="col-md-3">
<div class="card product-card shadow p-4 border-0" style={{ backgroundColor: "#edddd3ff" }}>
<div class="product-icon fs-3 mb-3">
  <i class="bi bi-droplet-fill"></i>
</div>

<h5 class="fw-bold">Drip Irrigation Kit</h5>
<p class="small">Efficient water-saving irrigation system.</p>
<p class="price">₹2000 / kit</p>

</div>
</div>

</div>
</div>
</section>


<section class="py-5">
<div class="container text-center">

<h2 class="fw-bold mb-3">🌟 Featured Supplies</h2>
<p class="text-muted mb-5">
Essential farm products to protect crops, improve yield, and modernize farming.
</p>

<div class="row g-4">


<div class="col-md-3">
<div class="card supply-card shadow p-4"style={{ backgroundColor: "#dad3edff" }}>
<div class="supply-icon mb-3 fs-3">🌿</div>
<h5 class="fw-bold">Neem Bio Pesticide</h5>
<p class="small">Natural pest control solution safe for crops.</p>
<p class="price">₹350 / liter</p>
<button class="btn btn-success btn-sm">View Product</button>
</div>
</div>


<div class="col-md-3">
<div class="card supply-card shadow p-4" style={{ backgroundColor: "#dad3edff" }}>
<div class="supply-icon mb-3 fs-3">🌾</div>
<h5 class="fw-bold">Organic Paddy Seeds</h5>
<p class="small">High-quality rice seeds for better harvest.</p>
<p class="price">₹800 / bag</p>
<button class="btn btn-success btn-sm">View Product</button>
</div>
</div>


<div class="col-md-3">
<div class="card supply-card shadow p-4" style={{ backgroundColor: "#dad3edff" }}>
<div class="supply-icon mb-3 fs-3">🚜</div>
<h5 class="fw-bold">Mini Tiller Machine</h5>
<p class="small">Compact machine for easy soil cultivation.</p>
<p class="price">₹15,000</p>
<button class="btn btn-success btn-sm">View Product</button>
</div>
</div>


<div class="col-md-3">
<div class="card supply-card shadow p-4" style={{ backgroundColor: "#dad3edff" }}>
<div class="supply-icon mb-3 fs-3">💧</div>
<h5 class="fw-bold">Sprinkler Irrigation Set</h5>
<p class="small">Uniform water distribution system.</p>
<p class="price">₹2500</p>
<button class="btn btn-success btn-sm">View Product</button>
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

export default product;