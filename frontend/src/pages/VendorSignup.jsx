import { useState } from "react";
import "../styles/vendorSignup.css";

const VendorSignup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    category: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const values = Object.values(form);
    if (values.some((v) => v === "")) {
      alert("All fields are mandatory");
      return;
    }

    alert("Vendor registered successfully (demo)");
    setForm({ name: "", email: "", password: "", category: "" });
  };

  return (
    <div className="vendor-signup-container">
      {/* Header */}
      <div className="signup-title">Event Management System</div>

      {/* Form */}
      <div className="signup-form">
        <div className="left">
          <label>Name</label>
          <label>Email</label>
          <label>Password</label>
          <label>Category</label>
        </div>

        <div className="right">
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

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="">Drop Down</option>
            <option value="catering">Catering</option>
            <option value="florist">Florist</option>
            <option value="decoration">Decoration</option>
            <option value="lighting">Lighting</option>
          </select>
        </div>
      </div>

      {/* Button */}
      <button className="signup-btn" onClick={handleSubmit}>
        Sign Up
      </button>
    </div>
  );
};

export default VendorSignup;
