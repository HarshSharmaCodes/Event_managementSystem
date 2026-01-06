import { useNavigate } from "react-router-dom";
import "../styles/requestItem.css";

const RequestItem = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="request-container">
      {/* Top Bar */}
      <div className="request-top">
        <button className="nav-btn" onClick={() => navigate("/user")}>
          Home
        </button>

        <div className="title">Request Item</div>

        <button className="nav-btn" onClick={logout}>
          LogOut
        </button>
      </div>

      {/* Items */}
      <div className="items-row">
        {["Item 1", "Item 2", "Item 3", "Item 4"].map((item) => (
          <div key={item} className="item-card">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequestItem;
