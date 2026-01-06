import { useNavigate } from "react-router-dom";
import "../styles/adminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="admin-container">
      {/* Top Bar */}
      <div className="top-bar">
        <button className="outline-btn" onClick={() => navigate("/admin")}>
          Home
        </button>

        <button className="outline-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Welcome */}
      <div className="welcome-box">
        <h2>Welcome Admin</h2>
      </div>

      {/* Maintenance Buttons */}
      <div className="maintenance-row">
        <button
          className="outline-btn big"
          onClick={() => navigate("/admin/maintain-user")}
        >
          Maintain User
        </button>

        <button
          className="outline-btn big"
          onClick={() => navigate("/admin/maintain-vendor")}
        >
          Maintain Vendor
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
