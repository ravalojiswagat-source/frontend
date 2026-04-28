import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [foods, setFoods] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then((res) => res.json())
      .then((data) => setFoods(data.meals || []));
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <>
            <div className="button-id">
              <div className="login-buttons">
                <button
                  className="primary-btn"
                  onClick={() => setCurrentPage("login")}
                >
                  Login
                </button>
                <button className="secondary-btn">Sign Up</button>
              </div>
            </div>

            <div className="hero-section">
              <h1>Welcome to FoodieHub</h1>
              <p>Experience the best flavors delivered to your home.</p>
              <button onClick={() => setCurrentPage("menu")}>
                Explore Menu
              </button>
            </div>
          </>
        );

      case "menu":
        return (
          <div className="container">
            <h2 className="page-title">Our Menu</h2>
            <div className="food-grid">
              {foods.map((item, index) => (
                <div className="card" key={index}>
                  <img src={item.strMealThumb} alt={item.strMeal} />
                  <div className="card-content">
                    <h4>{item.strMeal}</h4>
                    <p className="price">
                      ₹ {Math.floor(Math.random() * 300) + 100}
                    </p>
                    <button className="order-btn">Order Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "offers":
        return (
          <div className="container center-text">
            <h2>Exclusive Offers</h2>
            <div className="offer-card">
              FLAT 50% OFF on first order! Code: FIRST50
            </div>
            <div className="offer-card">
              Free Delivery on orders above ₹500
            </div>
          </div>
        );

      case "contact":
        return (
          <div className="container center-text">
            <h2>Contact Us</h2>
            <p>We'd love to hear from you!</p>
            <div className="contact-info">
              <p>📍 123 Food Street, Bengaluru</p>
              <p>📞 +91 9876543210</p>
              <p>📧 support@foodiehub.com</p>
            </div>
          </div>
        );

      case "login":
        return (
          <div className="login-section">
            <h2>Login / Sign In</h2>
            <form className="login-form">
              <input type="text" placeholder="Username or Email" />
              <input type="password" placeholder="Password" />
              <button type="submit">Login</button>
              <p>
                Don't have an account?{" "}
                <span className="signup-link">Sign Up</span>
              </p>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-wrapper">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo" onClick={() => setCurrentPage("home")}>
          FoodieHub
        </h2>
        <ul className="nav-links">
          <li onClick={() => setCurrentPage("home")}>Home</li>
          <li onClick={() => setCurrentPage("menu")}>Menu</li>
          <li onClick={() => setCurrentPage("offers")}>Offers</li>
          <li onClick={() => setCurrentPage("contact")}>Contact</li>
          <li onClick={() => setCurrentPage("login")}>Login</li>
        </ul>
      </nav>

      {/* Content */}
      <main className="main-content">{renderPage()}</main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 FoodieHub | Built with React</p>
      </footer>
    </div>
  );
}

export default App;