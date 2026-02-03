import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = async (e) => {
  e.preventDefault()

  //validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(username)) {
    setMessage("Please enter a valid email");
    return;
  }
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

  if (!username || !password) {
    setMessage("Please enter both username and password ");
    setMessageType("error");
    return;
  }
  if (!emailRegex.test(username)) {
      setMessage("Please enter a valid email");
      setMessageType("error");
      return;
    }

  if (!passwordRegex.test(password)) {
      setMessage(
        "Password must be at least 6 characters with uppercase, lowercase & number"
      );
      setMessageType("error");
      return;
    }

  try {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (response.ok) {
      setMessage(data.message + " ✅");
      setMessageType("success");

      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId);

      setTimeout(() => {
          navigate("/dashboard");
        }, 500);
    } else {
      setMessage(data.message + " ❌");
      setMessageType("error");
    }
  } catch (err) {
    setMessage("Server error ❌");
    setMessageType("error");
  }
};

  return (
    <div className="login-container">
      {message && (
        <p className={`message ${messageType}`}>
          {message}
        </p>
      )}
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
      <div className="form-group">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}/>
      </div>

      <div className="form-group password-wrapper">
       <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}/>

        <span
          className="toggle-password"
          onClick={() => setShowPassword(!showPassword)}
          title={showPassword ? "Hide password" : "Show password"}>
          {/* SVG eye icon */}
       </span>
     </div>
     <button type="submit">Login</button>
      </form>

      <p className="signup-text">
        Don't have an account?{" "}
        <Link to = "/signup" className="signup-link">
        Signup</Link>
      </p>
    </div>
  );
}

export default Login;
