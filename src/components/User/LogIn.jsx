import Navbar from "../Navigation/Navbar.jsx";
import Footer from "../Navigation/Footer.jsx";
import styles from "./LogIn.module.css";
import { useState } from "react";
import { Link } from "react-router";

function LogIn({ login }) {
  const init = { email: "", password: "" };
  const [loginCredentials, setLoginCredentials] = useState(init);
  const [error, setError] = useState("");

  const performLogin = async (evt) => {
    evt.preventDefault();
    setError("");
    if (loginCredentials.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    try {
      await login(loginCredentials.email, loginCredentials.password);
    } catch (error) {
      console.error(error);
      setError(
        "Login failed. Please check your email and password and try again.",
      );
    }
  };
  const onChange = (evt) => {
    setLoginCredentials({
      ...loginCredentials,
      [evt.target.id]: evt.target.value,
    });
  };

  return (
    <div className={styles.loginPage}>
      <Navbar user={null} showAuthLinks={false} />
      <div className={styles.login}>
        <h1>Login</h1>
        <form onSubmit={performLogin}>
          <input
            placeholder="Email"
            type="email"
            id="email"
            onChange={onChange}
            value={loginCredentials.email}
          />
          <input
            placeholder="Password"
            type="password"
            id="password"
            onChange={onChange}
            value={loginCredentials.password}
          />
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}{" "}
          <button type="submit">Login</button>
          <p>
            Dont have an account yet? Sign up <Link to="/register">here</Link>
          </p>
        </form>
      </div>
      <Footer />
    </div>
  );
}
export default LogIn;
