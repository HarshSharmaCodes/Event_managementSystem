import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

const Login = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!userId || !password) {
      alert("All fields are mandatory");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userId,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // store session
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      // role-based navigation
      if (data.role === "admin") {
        navigate("/admin");
      } else if (data.role === "vendor") {
        navigate("/vendor");
      } else if (data.role === "user") {
        navigate("/user");
      } else {
        alert("Invalid role");
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="title">Event Management System</h2>

        <div className="row">
          <label>User Id</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>

        <div className="row">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="button-row">
          <button className="cancel" onClick={() => {
            setUserId("");
            setPassword("");
          }}>
            Cancel
          </button>

          <button className="login" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
