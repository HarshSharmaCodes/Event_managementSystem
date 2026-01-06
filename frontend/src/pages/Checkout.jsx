import { useState } from "react";
import "../styles/checkout.css";
import OrderPopup from "../components/OrderPopup";

const Checkout = () => {
  const [showPopup, setShowPopup] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    number: "",
    payment: "",
    state: "",
    pin: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const orderNow = () => {
    const values = Object.values(form);
    if (values.some((v) => v === "")) {
      alert("All fields are mandatory");
      return;
    }

    // ✅ THIS OPENS THE POPUP
    setShowPopup(true);
  };

  return (
    <div className="checkout-container">
      {/* Header */}
      <div className="checkout-title">Item</div>
      <div className="checkout-subtitle">Details</div>

      {/* Form */}
      <div className="checkout-form">
        <div className="col">
          <label>Name</label>
          <input name="name" onChange={handleChange} />

          <label>E-mail</label>
          <input name="email" onChange={handleChange} />

          <label>Address</label>
          <input name="address" onChange={handleChange} />

          <label>City</label>
          <input name="city" onChange={handleChange} />
        </div>

        <div className="col">
          <label>Number</label>
          <input name="number" onChange={handleChange} />

          <label>Payment Method</label>
          <select name="payment" onChange={handleChange}>
            <option value="">Select</option>
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
          </select>

          <label>State</label>
          <input name="state" onChange={handleChange} />

          <label>Pin Code</label>
          <input name="pin" onChange={handleChange} />
        </div>
      </div>

      {/* Order Button */}
      <button className="order-btn" onClick={orderNow}>
        Order Now
      </button>

      {/* ✅ POPUP MUST BE HERE (VERY IMPORTANT) */}
      {showPopup && (
        <OrderPopup onClose={() => setShowPopup(false)} />
      )}
    </div>
  );
};

export default Checkout;
