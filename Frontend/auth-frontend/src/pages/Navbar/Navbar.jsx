import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import axios from "axios";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const [showForm, setShowForm] = useState(false);
  const [currentForm, setCurrentForm] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const backendUrl = "http://localhost:4000/api/user";
  const navigate = useNavigate();

  // Open login/signup popup
  const openForm = (formType) => {
    setCurrentForm(formType);
    setShowForm(true);
  };

  // Close popup
  const closeForm = () => setShowForm(false);

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, [setIsLoggedIn]);

  // Signup handler
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${backendUrl}/register`, {
        name,
        email,
        password,
      });

      alert(res.data.message);
      if (res.data.success) {
        setCurrentForm("login");
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong during signup.");
    }
  };

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${backendUrl}/login`, { email, password });
      if (res.data.success) {
        setIsLoggedIn(true);
        localStorage.setItem("token", res.data.token);
        setEmail("");
        setPassword("");
        closeForm();
        navigate("/logged"); // redirect to Hero page after login
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong during login.");
    }
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("token");
    navigate("/signup"); // redirect to signup page after logout
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">MyAuthApp</div>

      <div className="navbar-buttons">
        {!isLoggedIn ? (
          <button onClick={() => openForm("login")}>Login/Signup</button>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>

      {/* Login Form */}
      {showForm && currentForm === "login" && (
        <div className="popup">
          <form className="form" onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
            <div
              className="question"
              onClick={() => setCurrentForm("signup")}
            >
              Don't have an account? <span>Signup</span>
            </div>
            <p className="go-back" onClick={closeForm}>
              ⬅Go back
            </p>
          </form>
        </div>
      )}

      {/* Signup Form */}
      {showForm && currentForm === "signup" && (
        <div className="popup">
          <form className="form" onSubmit={handleSignup}>
            <h2>Signup</h2>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Signup</button>
            <div
              className="question"
              onClick={() => setCurrentForm("login")}
            >
              Already have an account? <span>Login</span>
            </div>
            <p className="go-back" onClick={closeForm}>
              ⬅Go back
            </p>
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
