import "../styles/orderPopup.css";

const OrderPopup = ({ onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h3>PopUp</h3>
        <h2>THANK YOU</h2>

        <div className="amount-box">Total Amount</div>

        <div className="details">
          <div>Name</div>
          <div>Number</div>

          <div>E-mail</div>
          <div>Payment Method</div>

          <div>Address</div>
          <div>State</div>

          <div>City</div>
          <div>PinCode</div>
        </div>

        <button className="continue-btn" onClick={onClose}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderPopup;
