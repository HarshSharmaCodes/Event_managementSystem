import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/updateStatus.css";

const UpdateStatus = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("Received");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleUpdate = () => {
    alert(`Status updated to: ${status}`);
  };

  return (
    <div className="update-container">
      {/* Top Bar */}
      <div className="update-top">
        <button onClick={() => navigate("/product-status")}>Home</button>
        <button onClick={logout}>LogOut</button>
      </div>

      {/* Update Box */}
      <div className="update-box">
        <h3>Update</h3>

        <label className="radio-row">
          <input
            type="radio"
            name="status"
            value="Received"
            checked={status === "Received"}
            onChange={(e) => setStatus(e.target.value)}
          />
          <span>Recieved</span>
        </label>

        <label className="radio-row">
          <input
            type="radio"
            name="status"
            value="Ready for Shipping"
            checked={status === "Ready for Shipping"}
            onChange={(e) => setStatus(e.target.value)}
          />
          <span>Ready for Shipping</span>
        </label>

        <label className="radio-row">
          <input
            type="radio"
            name="status"
            value="Out For Delivery"
            checked={status === "Out For Delivery"}
            onChange={(e) => setStatus(e.target.value)}
          />
          <span>Out For Delivery</span>
        </label>
      </div>

      {/* Update Button */}
      <button className="update-btn" onClick={handleUpdate}>
        Update
      </button>
    </div>
  );
};

export default UpdateStatus;
