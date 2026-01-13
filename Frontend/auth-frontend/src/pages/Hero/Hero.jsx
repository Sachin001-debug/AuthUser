import React, { useState } from "react";
import "./Hero.css";
import axios from "axios";

import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Hero = ({ isLoggedIn }) => {
   
  const API = `${import.meta.env.VITE_API_URL}/api/user/update`;


  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailWarning, setEmailWarning] = useState("");
  const [passwordWarning, setPasswordWarning] = useState("");
  const [nameWarning, setNameWarning] = useState("");

  const updateEmail = async () => {
    if (!email.includes("@")) {
      setEmailWarning("Invalid email format");
      return;
    }
    setEmailWarning("");

     try{
      const res = await axios.put(`${API}/email`, {email}, config);
      if(res.data.success){
        toast.success(res.data.message)
        setEmail("");
      }else{
        toast.error(res.data.message)
      }

     }catch(err){
      console.log(err);
      toast.error("Sthing went wrong")
     }
  };

  const updatePassword = async () => {
    if (password.length < 8) {
      setPasswordWarning("Password must be at least 8 characters");
      return;
    }
    setPasswordWarning("");

    try {
      const res = await axios.put(
        `${API}/password`,
        { password },
        config
      );
      alert(res.data.message);
      setPassword("");
    } catch (err) {
      console.log(err);
    }
  };

  const updateName = async () => {
    if (!name.trim()) {
      setNameWarning("Name is required");
      return;
    }
    setNameWarning("");

    try {
      const res = await axios.put(`${API}/name`, { name }, config);
      alert(res.data.message);
      setName("");
    } catch (err) {
      console.log(err);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="not-loggedin">
        Please Login First To Access The Page!!!
      </div>
    );
  }

  return (
    <div className="loggedin">
      <form>
        <div>
          <label>Edit Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="button" onClick={updateEmail}>
            Update Email
          </button>
          <p className="warning">{emailWarning}</p>
        </div>

        <div>
          <label>Edit Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="button" onClick={updatePassword}>
            Update Password
          </button>
          <p className="warning">{passwordWarning}</p>
        </div>

        <div>
          <label>Edit Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="button" onClick={updateName}>
            Update Name
          </button>
          <p className="warning">{nameWarning}</p>
        </div>
      </form>
   
<ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

    </div>
  );
};

export default Hero;
