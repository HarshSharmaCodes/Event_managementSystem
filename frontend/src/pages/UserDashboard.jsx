import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/userDashboard.css";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="user-container">
      {/* Header */}
      <div className="user-header">
        <h2>WELCOME USER</h2>
      </div>

      {/* Main Content */}
      <div className="user-content">
        {/* Left Dropdown */}
        <div className="category-box">
          <h4>Drop Down</h4>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="catering">Catering</option>
            <option value="florist">Florist</option>
            <option value="decoration">Decoration</option>
            <option value="lighting">Lighting</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="user-actions">
          <button
            className="user-btn"
            onClick={() => navigate("/user/vendors")}
          >
            Vendor
          </button>
          <button className="user-btn" onClick={() => navigate("/user/cart")}>
            Cart
          </button>
          <button className="user-btn">Guest List</button>
          <button
            className="user-btn"
            onClick={() => navigate("/user/order-status")}
          >
            Order Status
          </button>
        </div>
      </div>

      {/* Logout */}
      <div className="logout-row">
        <button className="logout-btn" onClick={logout}>
          LogOut
        </button>
      </div>
    </div>
  );
};

export default UserDashboard;
