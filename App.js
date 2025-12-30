import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.js";
import Transactions from "./pages/Transaction.js";
import Login from "./pages/Login.js";
import About from "./pages/About.js";
import logo from "./logo.png";
// Header component
function Header() {
  return (
    <header className="nav-wrapper">
      <div className="nav-container">

        {/* Logo Section */}
        <div className="nav-left">
          <div className="logo-circle">
            <img src={logo} alt="FinanceGuide Logo" className="logo-img" />
          </div>
          <span className="logo-text">FinanceGuide</span>

          {/* Menu */}
          <ul className="nav-menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/transactions">Transactions</Link></li>
            <li><Link to="/about">About</Link></li>

            <div className="divider"></div>


          </ul>
        </div>

        {/*Login */}
        <div className="nav-right">
          {/* Login Button */}
          <Link to="/login">
            <button className="login-btn">Login / Sign Up</button>
          </Link>
        </div>

      </div>
    </header>
  );
}

// Footer component
function Footer() {
  return (
    <footer className="bg-blue-600 text-white text-center p-3 mt-10">
      <p>© {new Date().getFullYear()} FinanceGuide.com | Smart Finance Tracker</p>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
