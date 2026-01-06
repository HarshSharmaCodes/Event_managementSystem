import { useNavigate } from "react-router-dom";
import "../styles/orderStatus.css";

const OrderStatus = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="status-container">
      {/* Top Bar */}
      <div className="status-top">
        <button onClick={() => navigate("/user")}>Home</button>
        <button onClick={logout}>LogOut</button>
      </div>

      {/* Title */}
      <div className="status-title">User Order Status</div>

      {/* Status Details */}
      <div className="status-grid">
        <div className="label">Name</div>
        <div className="label">E-mail</div>
        <div className="label">Address</div>
        <div className="label">Status</div>

        <div className="value">John Doe</div>
        <div className="value">john@email.com</div>
        <div className="value">Delhi, India</div>
        <div className="value">Confirmed</div>
      </div>
    </div>
  );
};

export default OrderStatus;
