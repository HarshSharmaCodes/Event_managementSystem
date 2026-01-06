import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/userSignup.css";

const UserSignup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    if (!form.name || !form.email || !form.password) {
      alert("All fields are mandatory");
      return;
    }

    alert("User registered successfully (demo)");
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <div className="user-signup-container">
      {/* Top Buttons */}
      <div className="top-buttons">
        <button className="nav-btn">Chart</button>
        <button className="nav-btn" onClick={() => navigate("/")}>
          Back
        </button>
      </div>

      {/* Title */}
      <div className="signup-title">Event Management System</div>

      {/* Form */}
      <div className="signup-form">
        <div className="labels">
          <label>Name</label>
          <label>Email</label>
          <label>Password</label>
        </div>

        <div className="inputs">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Button */}
      <button className="signup-btn" onClick={handleSignup}>
        Sign Up
      </button>
    </div>
  );
};

export default UserSignup;