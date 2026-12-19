import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import styles from "./Home.module.css";
import ticketPreview from "../../assets/ticketpreview.png";
import { Link } from "react-router";

export default function Home({ user, loggedIn, logout }) {
  return (
    <div className={styles.home}>
      <Navbar user={user} logout={logout} />
      <main>
        <div className={styles.text}>
          <h1>Ticket System Support</h1>
          <p>
            Welcome to Ticket System, a ticket app, where you can create your
            own ticket, follow the process and get updates and feedback from the
            support staff.
          </p>
          <div>
            {loggedIn ? (
              <Link className={styles.button} to="/tickets">
                Go to tickets
              </Link>
            ) : (
              <Link className={styles.button} to="/register">
                Get Started
              </Link>
            )}
          </div>
        </div>
        <img src={ticketPreview} alt="Preview of Ticket System's ticketlist" />
      </main>
      <Footer />
    </div>
  );
}
