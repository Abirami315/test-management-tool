import { useState } from "react";
import { Link } from "react-router-dom";
import "../login/login.css";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

     // ----- Validation -----
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/; // min 6 chars, 1 uppercase, 1 lowercase, 1 number

    if (!username || !password) {
      setMessage("Please fill all fields ❌");
      setMessageType("error");
      return;
    }
    if (!emailRegex.test(username)) {
      setMessage("Please enter a valid email ❌");
      setMessageType("error");
      return;
    }

    if (!passwordRegex.test(password)) {
      setMessage(
        "Password must be at least 6 characters with uppercase, lowercase & number ❌"
      );
      setMessageType("error");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Signup successful ✅");
        setMessageType("success");
        setUsername("");
        setPassword("");
      } else {
        setMessage(data.message + " ❌");
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Server error ❌");
      setMessageType("error");
    }
  };

  return (
    <div className="login-container">
      {message && <p className={`message ${messageType}`}>{message}</p>}
      <h2>Signup</h2>

      <form onSubmit={handleSignup}>
  <div className="form-group">
    <input
      type="text"
      placeholder="Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
    />
  </div>

  <div className="form-group password-wrapper">
    <input
      type={showPassword ? "text" : "password"}
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <span
      className="toggle-password"
      onClick={() => setShowPassword(!showPassword)}
      title={showPassword ? "Hide password" : "Show password"}
    >
      {/* SAME SVG eye icon as Login */}
    </span>
  </div>

  <button type="submit">Signup</button>
</form>

      <p className="signup-text">
        Already have an account?{" "}
        <Link to="/" className="signup-link">Login</Link>
      </p>
    </div>
  );
}

export default Signup;
