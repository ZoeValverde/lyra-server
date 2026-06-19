import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <header>
      <h1>Lyra</h1>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/politics-and-service">Políticas</Link>

        {isAuthenticated ? (
          <>
            <Link to="/mi-perfil">Mi Perfil</Link>
            <button onClick={handleLogout}>Cerrar sesión</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Registro</Link>
            <button onClick={handleLogin}>Simular Login</button>
          </>
        )}
      </nav>
    </header>
  );
};

export { Header };
