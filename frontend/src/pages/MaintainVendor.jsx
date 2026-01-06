import { useNavigate } from "react-router-dom";
import "../styles/maintainVendor.css";

const MaintainVendor = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="maintain-container">
      {/* Top bar */}
      <div className="top-bar">
        <button className="outline-btn" onClick={() => navigate("/admin")}>
          Home
        </button>
        <button className="outline-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Main content */}
      <div className="maintenance-box">
        {/* Membership */}
        <div className="section">
          <button className="outline-btn label">Membership</button>
          <div className="actions">
            <button className="outline-btn">Add</button>
            <button className="outline-btn">Update</button>
          </div>
        </div>

        {/* Vendor Management */}
        <div className="section">
          <button className="outline-btn label">Vendor Management</button>
          <div className="actions">
            <button
              className="outline-btn"
              onClick={() => navigate("vendor/signup")}
            >
              Add
            </button>
            <button className="outline-btn">Update</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaintainVendor;
