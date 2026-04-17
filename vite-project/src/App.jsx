import { useState, useEffect } from "react";
import logo from "./assets/images/logo.png";
import "./App.css";

function App() {
  // 🔒 Lock screen state
  const [isLocked, setIsLocked] = useState(true);

  // 🔄 Signup toggle
  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      setGreeting("Good Morning ☀️");
    } else if (hour >= 12 && hour < 17) {
      setGreeting("Good Afternoon 🌤");
    } else {
      setGreeting("Good Evening 🌙");
    }
  }, []);

  const validateEmail = (value) => {
    setEmail(value);
    if (!value.includes("@")) {
      setEmailError("Invalid email format");
    } else {
      setEmailError("");
    }
  };

  const validatePassword = (value) => {
    setPassword(value);
    if (value.length < 6) {
      setPasswordError("Password must be at least 6 characters");
    } else {
      setPasswordError("");
    }
  };

  const isFormValid =
    email.includes("@") &&
    password.length >= 6 &&
    (!isSignup || name.trim() !== "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      alert("Signup successful (backend not connected)");
    } else {
      alert("Login successful (backend not connected)");
    }
  };

  return (
    <div className="login-container">

      {/* 🔒 LOCK SCREEN */}
      {isLocked && (
        <div className="lock-screen">
          <h1>Your Gateway To The Football Universe</h1>
          <button
            className="begin-btn"
            onClick={() => {
              document.body.classList.add("unlocking");
              setTimeout(() => setIsLocked(false), 500);
            }}
          >
            Enter Your Arena
          </button>
        </div>
      )}

      {/* 🔓 MAIN LOGIN / SIGNUP PAGE */}
      {!isLocked && (
        <>
          {/* Floating circles */}
          <div className="floating-circles">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Portal title - top left */}
          <div className="portal-title">
            <img src={logo} alt="College Logo" />
            <span>HARDWORK BETTER THAN TALENT</span>
          </div>

          {/* Greeting - top center */}
          <div className="greeting">{greeting}</div>

          {/* Login / Signup form */}
          <form className="login-box" onSubmit={handleSubmit}>
            <h2>{isSignup ? "Sign Up" : "Login"}</h2>

            {/* Name - signup only */}
            {isSignup && (
              <div className="input-group">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder=" "
                  required
                />
                <label>Full Name</label>
              </div>
            )}

            {/* Email */}
            <div className="input-group">
              <input
                type="email"
                value={email}
                onChange={(e) => validateEmail(e.target.value)}
                placeholder=" "
                required
              />
              <label>Email</label>
              {emailError && <p className="error">{emailError}</p>}
            </div>

            {/* Password */}
            <div className="input-group">
              <input
                type="password"
                value={password}
                onChange={(e) => validatePassword(e.target.value)}
                placeholder=" "
                required
              />
              <label>Password</label>
              {passwordError && <p className="error">{passwordError}</p>}
            </div>

            <button type="submit" disabled={!isFormValid}>
              {isSignup ? "Create Account" : "Login"}
            </button>

            {/* Toggle */}
            <p className="toggle-text">
              {isSignup ? "Already have an account?" : "New user?"}
              <span onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? " Login" : " Create account"}
              </span>
            </p>
          </form>
        </>
      )}
    </div>
  );
}

export default App;
