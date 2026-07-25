import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Login(props) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isError, setIsError] = useState("");
  const [isSuccess, setIsSuccess] = useState("");

  async function handleLogin() {
    if (!username || !password) {
      setIsError("Please enter both username and password.");
      setIsSuccess("");
      return;
    }

    const requestBody = { username: username.trim(), password: password.trim() };
    try {
      let response = await axios.post("http://localhost:8080/users/login", requestBody);

      if (response.status === 200) {
        let token = response.data;
        sessionStorage.setItem("token", token);
        navigate("/table");
        return;
      }

      setIsSuccess("");
      setIsError("The username or password is wrong!");
    } catch (error) {
      console.error(error);
      setIsSuccess("");
      setIsError(
        error.response?.data ||
          "Login failed. Make sure the backend is running and the credentials are correct."
      );
    } finally {
      setTimeout(() => {
        setIsSuccess("");
        setIsError("");
      }, 3000);
    }
  }

  async function handleRegister() {
    if (!username || !password) {
      setIsError("Please enter both username and password.");
      setIsSuccess("");
      return;
    }

    const userObject = { username: username.trim(), password: password.trim() };
    try {
      let response = await axios.post("http://localhost:8080/users/register", userObject, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        setIsError("");
        setIsSuccess("You are registered! Please log in.");
        setUsername("");
        setPassword("");
      } else {
        setIsSuccess("");
        setIsError("The username already exists! Please choose another one.");
      }
    } catch (error) {
      console.error(error);
      setIsSuccess("");
      setIsError(
        error.response?.data ||
          (error.response?.status === 409
            ? "The username already exists! Please choose another one."
            : "Registration failed. Make sure the backend is running.")
      );
    } finally {
      setTimeout(() => {
        setIsSuccess("");
        setIsError("");
      }, 3000);
    }
  }

  return (
    <div className="container">
      <h1>LIBRARY HOME PAGE</h1>
      <label htmlFor="username">username:</label>
      <input
        type="text"
        name="username"
        value={username}
        onChange={(e) => {
          setUsername(e.target.value.trim());
        }}
      />
      <br />
      <label htmlFor="password">password:</label>
      <input
        type="password"
        name="password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value.trim());
        }}
      />
      <div className="button-container">
        <button type="button" className="button login" onClick={handleLogin}>
          Login
        </button>
        <button type="button" className="button register" onClick={handleRegister}>
          Register
        </button>
      </div>
      {isError ? <p className="error">{isError}</p> : null}
      {isSuccess ? <p className="success">{isSuccess}</p> : null}
    </div>
  );
}

export default Login;
