import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    console.log(email, password);

    try {
      const res = await axios.post("http://localhost:5289/api/auth/login", {
        email: email.trim(),
        password: password.trim(),
      });

      console.log(res.data);

      localStorage.setItem("token", "loggedin");
      localStorage.setItem("userId", res.data.id);
      localStorage.setItem("userName", res.data.name);
      navigate("/");
    } 
    catch (error) {
      console.log(error.response?.data);
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;