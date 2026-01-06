import { useNavigate } from "react-router-dom";
import "../styles/vendorProductsUser.css";

const VendorProductsUser = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="vp-container">
      {/* Top Bar */}
      <div className="vp-top">
        <button className="outline-btn" onClick={() => navigate("/user/vendors")}>
          Home
        </button>

        <div className="vendor-title">Vendor Name</div>

        <button className="outline-btn" onClick={logout}>
          LogOut
        </button>
      </div>

      {/* Products Label */}
      <div className="products-label">Products</div>

      {/* Product Cards */}
      <div className="vp-cards">
        {["Product 1", "Product 2", "Product 3", "Product 4"].map(
          (product) => (
            <div key={product} className="vp-card">
              <h3>{product}</h3>
              <p>Price</p>
              <button className="add-cart">Add to Cart</button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default VendorProductsUser;
