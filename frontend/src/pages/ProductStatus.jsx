import { useNavigate } from "react-router-dom";
import "../styles/productStatus.css";

const ProductStatus = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="ps-container">
      {/* Page Title */}
      <div className="ps-title">Product Status</div>

      {/* Top Bar */}
      <div className="ps-top">
        <button className="ps-btn" onClick={() => navigate("/vendor")}>
          Home
        </button>

        <button className="ps-btn" onClick={logout}>
          LogOut
        </button>
      </div>

      {/* Table Header */}
      <div className="ps-header">
        <div>Name</div>
        <div>E-Mail</div>
        <div>Address</div>
        <div>Status</div>
        <div>Update</div>
        <div>Delete</div>
      </div>

      {/* Table Row */}
      <div className="ps-row">
        <div>John Doe</div>
        <div>john@email.com</div>
        <div>Delhi, India</div>
        <div>Pending</div>
        <div>
          <button
            className="action-btn"
            onClick={() => navigate("/product-status/update")}
          >
            Update
          </button>
        </div>
        <div>
          <button className="action-btn">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ProductStatus;
