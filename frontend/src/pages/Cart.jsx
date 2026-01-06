import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";

const Cart = () => {
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(2);
  const price = 100;
  const total = price * quantity;

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="cart-container">
      {/* Top Navigation */}
      <div className="cart-top">
        <button onClick={() => navigate("/user")}>Home</button>
        <button>View Product</button>
        <button onClick={() => navigate("/user/request-item")}>
          Request Item
        </button>
        <button>Product Status</button>
        <button onClick={logout}>LogOut</button>
      </div>

      {/* Title */}
      <div className="cart-title">Shopping Cart</div>

      {/* Table Header */}
      <div className="cart-header">
        <div>Image</div>
        <div>Name</div>
        <div>Price</div>
        <div>Quantity</div>
        <div>Total Price</div>
        <div>Action</div>
      </div>

      {/* Table Row */}
      <div className="cart-row">
        <div className="image-box">Image</div>
        <div>Product Name</div>
        <div>100/-</div>

        <div>
          <select
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>

        <div>{total}/-</div>

        <div>
          <button className="remove-btn">Remove</button>
        </div>
      </div>

      {/* Grand Total */}
      <div className="grand-total">
        <div>Grand Total</div>
        <div>{total}/-</div>
        <button className="delete-all">Delete All</button>
      </div>

      {/* Checkout */}
      <div className="checkout">
        <button
          className="checkout-btn"
          onClick={() => navigate("/user/checkout")}
        >
          Proceed to CheckOut
        </button>
      </div>
    </div>
  );
};

export default Cart;
