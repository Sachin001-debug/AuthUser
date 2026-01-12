import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./pages/Navbar/Navbar";
import Hero from "./pages/Hero/Hero";
import SignupPage from "./pages/SignupPage";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        {/* Signup/Login page */}
        <Route
          path="/signup"
          element={
            !isLoggedIn ? <SignupPage setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/logged" />
          }
        />

        {/* Logged-in page */}
        <Route
          path="/logged"
          element={
            isLoggedIn ? <Hero isLoggedIn={isLoggedIn} /> : <Navigate to="/signup" />
          }
        />

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/signup" />} />
      </Routes>
    </Router>
  );
};

export default App;
