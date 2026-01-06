import { useNavigate } from "react-router-dom";
import "../styles/maintainUser.css";

const MaintainUser = () => {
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
          <div className="label-text">Membership</div>
          <div className="actions">
            <button
              className="outline-btn"
              onClick={() => navigate("/admin/membership/add")}
            >
              Add
            </button>
            <button
              className="outline-btn"
              onClick={() => navigate("/admin/membership/update")}
            >
              Update
            </button>
          </div>
        </div>

        {/* User Management */}
        <div className="section">
          <div className="label-text">User Management</div>
          <div className="actions">
            <button
              className="outline-btn"
              onClick={() => navigate("user/signup")}
            >
              Add
            </button>
            <button className="outline-btn">
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaintainUser;