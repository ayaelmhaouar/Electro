import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";  
function Login({ setIsLoggedIn, setAdmin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const admin = { username: "admin", password: "admin123" };
    const client = { username: "client", password: "client123" };

    if (username === admin.username && password === admin.password) {
      setIsLoggedIn(true);
      setAdmin(true);
      navigate("/dashboard");
    } else if (username === client.username && password === client.password) {
      setIsLoggedIn(true);
      setAdmin(false);
      navigate("/");
    } else {
      setErrorMessage("Invalid username or password");
    }
  };

  return (
    <div className="page pc">
      {/* Navbar */}
      <nav style={{ backgroundColor: "#003580", padding: "10px 0" }}>
        <ul style={{ display: "flex", justifyContent: "center", listStyle: "none", margin: 0, padding: 0 }}>
          <li style={{ margin: "0 15px" }}>
            <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Accueil</Link>
          </li>
          <li style={{ margin: "0 15px" }}>
            <Link to="/pc" style={{ color: "white", textDecoration: "none" }}>Nos PC</Link>
          </li>
          <li style={{ margin: "0 15px" }}>
            <Link to="/booking" style={{ color: "white", textDecoration: "none" }}>Booking</Link>
          </li>
          <li style={{ margin: "0 15px" }}>
            <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
          </li>
         
        </ul>
      </nav>

      <div className="login" style={{ textAlign: "center", padding: "50px" }}>
        <h1>Login</h1>
        <form onSubmit={handleLogin} style={{ maxWidth: "300px", margin: "auto" }}>
          <input
            type="text"
            placeholder="Username"
            style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div style={{ marginBottom: "10px" }}>
            <input type="checkbox" id="remember" />
            <label htmlFor="remember" style={{ marginLeft: "5px" }}>
              Remember me
            </label>
          </div>
          <button className="button" style={{ width: "100%" }}>
            Login
          </button>
        </form>

        {errorMessage && <p style={{ color: "red", marginTop: "10px" }}>{errorMessage}</p>}
      </div>
    </div>
  );
}

export default Login;
