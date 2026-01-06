import { useNavigate } from "react-router-dom";
import "../styles/vendorDashboard.css";

const VendorDashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="vendor-container">
      {/* Welcome Box */}
      <div className="welcome-box">
        <h2>Welcome</h2>
        <h3>Vendor</h3>
      </div>

      {/* Action Buttons */}
      <div className="button-row">
        <button
          className="vendor-btn"
          // onClick={() => navigate("/vendor/products")}
        >
          Your Item
        </button>

        <button
          className="vendor-btn"
          onClick={() => navigate("/vendor/products")}
        >
          Add New Item
        </button>

        <button
          className="vendor-btn"
          onClick={() => navigate("/vendor/transactions")}
        >
          Transaction
        </button>

        <button className="vendor-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default VendorDashboard;
