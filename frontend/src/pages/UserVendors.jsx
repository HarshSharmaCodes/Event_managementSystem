import { useNavigate } from "react-router-dom";
import "../styles/userVendors.css";

const UserVendors = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="vendors-container">
      {/* Top Bar */}
      <div className="vendors-top">
        <button className="outline-btn" onClick={() => navigate("/user")}>
          Home
        </button>

        <div className="category-title">Vendor &nbsp;&nbsp; Florist</div>

        <button className="outline-btn" onClick={logout}>
          LogOut
        </button>
      </div>

      {/* Vendor Cards */}
      <div className="vendor-cards">
        {["Vendor 1", "Vendor 2", "Vendor 3", "Vendor 4"].map((vendor) => (
          <div key={vendor} className="vendor-card">
            <h3>{vendor}</h3>
            <p>Contact Details</p>
            <button
              className="shop-btn"
              onClick={() => navigate("/user/vendor-products")}
            >
              Shop Item
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserVendors;
