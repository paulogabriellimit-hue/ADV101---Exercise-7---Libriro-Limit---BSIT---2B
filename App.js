import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("login"); // can be 'login' or 'register'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // LOGIN handler
  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      alert("Login successful!");
      setPage("dashboard");
    } else {
      alert("Invalid email or password!");
    }
  };

  // REGISTER handler
  const handleRegister = (e) => {
    e.preventDefault();
    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Registration successful! You can now login.");
    setPage("login");
  };

  // DASHBOARD page
  if (page === "dashboard") {
    return (
      <div className="card">
        <h1>Welcome to the Dashboard 🎉</h1>
        <button onClick={() => setPage("login")}>Logout</button>
      </div>
    );
  }

  // LOGIN page
  if (page === "login") {
    return (
      <div className="card">
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        <p>
          Don't have an account?{" "}
          <button onClick={() => setPage("register")}>Register</button>
        </p>
      </div>
    );
  }

  // REGISTER page
  return (
    <div className="card">
      <h1>Register</h1>
      <form onSubmit={handleRegister}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account?{" "}
        <button onClick={() => setPage("login")}>Login</button>
      </p>
    </div>
  );
}

export default App;