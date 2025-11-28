import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>Welcome to Dashboard</h2>

      <p style={{ color: "#555", marginBottom: "25px" }}>
        You are logged in successfully.
      </p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

