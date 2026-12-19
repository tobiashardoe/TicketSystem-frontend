import styles from "./Navbar.module.css";
import { Link } from "react-router";

export default function Navbar({
  user,
  logout,
  showAuthLinks = true,
  toggleMenu,
}) {
  const isLoggedIn = user !== null;

  return (
    <header className={styles.navbar}>
      <nav>
        {toggleMenu && (
          <button
            type="button"
            className={styles.menuButton}
            onClick={toggleMenu}
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        )}
        <Link className={styles.logo} to="/">
          TicketSystem
        </Link>
        {isLoggedIn ? (
          <>
            <p>Welcome {user.name} </p>
            <button onClick={logout}> Log out </button>
          </>
        ) : (
          showAuthLinks && (
            <>
              <Link to="/login"> Log in</Link>
              <Link to="/register"> Sign up</Link>
            </>
          )
        )}
      </nav>
    </header>
  );
}
