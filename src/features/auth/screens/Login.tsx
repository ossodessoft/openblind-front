import { useNavigate } from "react-router-dom";
import { setAuth } from "../services/auth.storage";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    setAuth(true);
    navigate("/", { replace: true });
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Login</h1>
      <p>Demo: presiona para simular inicio de sesión.</p>
      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}
