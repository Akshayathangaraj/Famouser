import React, { useState } from "react";
import axios from "axios";
import "./VendorAuth.css";

const VendorAuth = ({ onLoginSuccess, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async () => {
    try {
      const url = isLogin
        ? "http://localhost:5001/api/vendor/login"
        : "http://localhost:5001/api/vendor/register";

      const res = await axios.post(url, form);

      if (isLogin) {
        localStorage.setItem("vendorToken", res.data.token);
        localStorage.setItem("storeId", res.data.vendor.storeId);

        onLoginSuccess();
      } else {
        alert("Signup success, please login");
        setIsLogin(true);
      }
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Something wrong"));
    }
  };

  return (
  <div className="auth-container">
    <div className="auth-card">
      <h2>{isLogin ? "Vendor Login" : "Vendor Signup"}</h2>
      <p>
        {isLogin
          ? "Login to manage your store"
          : "Create your vendor account"}
      </p>

      {!isLogin && (
        <input
          placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      )}

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button onClick={handleSubmit}>
        {isLogin ? "Login" : "Signup"}
      </button>

      <div className="switch-text">
        {isLogin ? "New vendor? " : "Already registered? "}
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Signup" : "Login"}
        </span>
      </div>

      <button className="back-btn-auth" onClick={onBack}>
        Back to Home
      </button>
    </div>
  </div>
);
};

export default VendorAuth;