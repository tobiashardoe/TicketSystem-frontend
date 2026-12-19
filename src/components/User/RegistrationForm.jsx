import Navbar from "../Navigation/Navbar.jsx";
import Footer from "../Navigation/Footer.jsx";
import styles from "./RegistrationForm.module.css";
import { useState } from "react";
import { Link } from "react-router";

export default function RegistrationForm({
  onRegister,
  supporterCreation = false,
}) {
  const init = { name: "", email: "", password: "", confirmPassword: "" };
  const [credentials, setCredentials] = useState(init);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const performRegistration = (evt) => {
    evt.preventDefault();
    setSuccess("");
    setError("");
    if (credentials.password !== credentials.confirmPassword) {
      setError("Passwords do not match");
      return;
    } else if (credentials.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }
    setError("");
    onRegister(credentials.name, credentials.email, credentials.password)
      .then(() => {
        setCredentials(init);
        setSuccess("Registration successful");
      })
      .catch(() => setError("Registration failed"));
  };

  const onChange = (evt) => {
    setCredentials({ ...credentials, [evt.target.id]: evt.target.value });
  };

  return (
    <div
      className={
        supporterCreation ? styles.supporterPage : styles.registrationPage
      }
    >
      {!supporterCreation && <Navbar user={null} showAuthLinks={false} />}
      <div className={styles.registrationForm}>
        <h1>Registration</h1>
        <form onSubmit={performRegistration}>
          <input
            placeholder="Full name"
            type="text"
            id="name"
            onChange={onChange}
            required
            value={credentials.name}
          />
          <input
            placeholder="Email"
            type="email"
            id="email"
            onChange={onChange}
            required
            value={credentials.email}
          />
          <input
            placeholder="Password"
            type="password"
            id="password"
            onChange={onChange}
            required
            value={credentials.password}
          />
          <input
            placeholder="Confirm password"
            type="password"
            id="confirmPassword"
            onChange={onChange}
            required
            value={credentials.confirmPassword}
          />
          {error && <p className={styles.error}>{error}</p>}
          {supporterCreation ? (
            <button type="submit">Create Supporter</button>
          ) : (
            <button type="submit">Sign up</button>
          )}
          {success && <p>{success}</p>}
          {supporterCreation ? (
            ""
          ) : (
            <p>
              Already have an account? Login <Link to="/login">here</Link>
            </p>
          )}
        </form>
      </div>
      {!supporterCreation && <Footer />}
    </div>
  );
}
