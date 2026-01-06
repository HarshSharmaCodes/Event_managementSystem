import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/vendorProducts.css";

const VendorProducts = () => {
  const navigate = useNavigate();

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const addProduct = () => {
    if (!productName || !price || !image) {
      alert("All fields are mandatory");
      return;
    }
    alert("Product added (demo)");
    setProductName("");
    setPrice("");
    setImage("");
  };

  return (
    <div className="vendor-product-container">
      {/* Top Bar */}
      <div className="vendor-top-bar">
        <div className="welcome-text">Welcome Vendor</div>
        <div className="top-actions">
          <button onClick={() => navigate("/product-status")}>
            Product Status
          </button>
          <button onClick={() => navigate("/user/request-item")}>
            Request Item
          </button>
          <button onClick={() => navigate("#")}>
            View Product
          </button>
          <button onClick={logout}>Log Out</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="vendor-content">
        {/* Left Form */}
        <div className="add-product-box">
          <input
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
          <input
            placeholder="Product Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            placeholder="Product Image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <button onClick={addProduct}>Add The Product</button>
        </div>

        {/* Right Product Table */}
        <div className="product-table">
          <div className="table-header">
            <div>Product Image</div>
            <div>Product Name</div>
            <div>Product Price</div>
            <div>Action</div>
          </div>

          <div className="table-row">
            <div className="image-box">Image</div>
            <div>Image Name</div>
            <div>Rs/-</div>
            <div className="action-buttons">
              <button className="delete">Delete</button>
              <button className="update">Update</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorProducts;
