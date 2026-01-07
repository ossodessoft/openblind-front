import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearAuth } from "../../../features/auth/services/auth.storage";
import "./AppLayout.css";

export default function AppLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <div className="layout">
      <div className="topbar">
        <h1>OpenBlind</h1>
        <button onClick={handleLogout}>Salir</button>
      </div>

      <nav className="nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink to="/incidents" className={({ isActive }) => (isActive ? "active" : "")}>
          Incidents
        </NavLink>
        <NavLink to="/support" className={({ isActive }) => (isActive ? "active" : "")}>
          Support
        </NavLink>
      </nav>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
