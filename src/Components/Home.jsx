import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";



function Home() {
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

      <section class="hero d-flex align-items-center text-white" >
  <div class="container text-center">
    <h1 class="fw-bold display-4 text-black mt-5">Empowering Modern Farming 🌱</h1>
    <p class="lead text-black">Premium seeds, smart tools, and eco-friendly solutions for better harvest.</p>

    <div class="mt-4">
      <Link to="/About" class="btn btn-warning btn-lg me-2">Shop Now</Link>
      <Link  to="/products" class="btn btn-outline-dark btn-lg">Explore Products</Link>
    </div>

  </div>
</section>
  



<section class=" py-5">
<div class="container text-center">

<h2 class="mb-3 fw-bold">Our Categories 🌾</h2>
<p class="text-muted mb-5">
Explore a wide range of farm supplies designed to improve productivity and crop quality.
</p>

<div class="row g-4">


<div class="col-md-3">
<div class="card category-card p-4 shadow border-0" style={{background: "linear-gradient(45deg, #90daa1ff, #629eb8ff)"}}>
<div class="category-icon mb-3">🌾</div>
<h5 class="fw-bold">Seeds</h5>
<p class="small">
High-quality hybrid and organic seeds for better yield and growth.
</p>

</div>
</div>


<div class="col-md-3">
<div class="card category-card p-4 shadow border-0" style={{background: "linear-gradient(45deg, #90daa1ff, #629eb8ff)"}}>
<div class="category-icon mb-3">🌿</div>
<h5 class="fw-bold">Fertilizers</h5>
<p class="small">
Nutrient-rich fertilizers to improve soil health and crop strength.
</p>

</div>
</div>


<div class="col-md-3">
<div class="card category-card p-4 shadow border-0"  style={{background: "linear-gradient(45deg, #90daa1ff, #629eb8ff)"}}>
<div class="category-icon mb-3">🚜</div>
<h5 class="fw-bold">Tools</h5>
<p class="small">
Durable farming tools for efficient and easy agricultural work.
</p>

</div>
</div>


<div class="col-md-3">
<div class="card category-card p-4 shadow border-0"  style={{background: "linear-gradient(45deg, #90daa1ff, #629eb8ff)"}}>
<div class="category-icon mb-3">💧</div>
<h5 class="fw-bold">Irrigation</h5>
<p class="small">
Smart irrigation systems to save water and improve crop growth.
</p>

</div>
</div>

</div>
</div>
</section>

<section class="hero text-center py-5" style={{background:"#e9f7ef;"}}>
  <div class="container">
    <h1 class="fw-bold">Your Trusted Farm Partner</h1>
    <p class="lead text-muted">
      Everything you need for successful farming – from seeds to irrigation systems.
    </p>

    <div class="mt-4">
      <button class="btn btn-success btn-lg">Shop Now</button>
    </div>

    <div class="row mt-5">
     
      <div class="col-md-4">
        <div class="p-3 shadow rounded">
        <h5>🌾 Quality Seeds</h5>
        <p>High germination and better yield</p>
      </div>
     </div>

      <div class="col-md-4">
        <div class="p-3 shadow rounded">
        <h5>🌿 Eco Products</h5>
        <p>Safe and sustainable farming</p>
      </div> 
       </div>

      <div class="col-md-4">
        <div class="p-3 shadow rounded">
        <h5>🚜 Modern Tools</h5>
        <p>Improve efficiency and productivity</p>
      </div>
        </div>
    </div>
  </div>
</section>


<section class="py-5">
<div class="container text-center">

<h2 class="mb-3 fw-bold">🎁 Special Offers</h2>
<p class="text-muted mb-5">
Grab the best deals on farm supplies and save more on every purchase!
</p>

<div class="row g-4">


<div class="col-md-4">
<div class="card offer-card shadow p-4" style={{ backgroundColor: "#dfecd9ff" }}>
<div class="offer-icon mb-3">🌾</div>
<h4 class="fw-bold">20% OFF</h4>
<p class="text-muted">On all premium quality seeds</p>

</div>
</div>


<div class="col-md-4">
<div class="card offer-card shadow p-4" style={{ backgroundColor: "#dfecd9ff" }}>
<div class="offer-icon mb-3">🌿</div>
<h4 class="fw-bold">Buy 1 Get 1</h4>
<p class="text-muted">Exclusive deal on fertilizers</p>

</div>
</div>


<div class="col-md-4">
<div class="card offer-card shadow p-4" style={{ backgroundColor: "#dfecd9ff" }}>
<div class="offer-icon mb-3">🚚</div>
<h4 class="fw-bold">Free Delivery</h4>
<p class="text-muted">On orders above ₹2000</p>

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

export default Home;