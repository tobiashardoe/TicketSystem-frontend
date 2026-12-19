import facade from "../../services/apiFacade.js";
import styles from "./Sidebar.module.css";
import { NavLink } from "react-router";

export default function Sidebar({ loggedIn, openMenu, closeMenu }) {
  const isUser = facade.hasUserAccess("USER", loggedIn);
  const isAdmin = facade.hasUserAccess("ADMIN", loggedIn);

  return (
    <aside
      className={`${styles.sidebar} ${openMenu ? styles.open : styles.close}`}
    >
      <nav>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : undefined)}
          onClick={closeMenu}
          to="/tickets"
        >
          {isUser ? "My Tickets" : "Tickets"}
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : undefined)}
          onClick={closeMenu}
          to="/profile"
        >
          My Profile
        </NavLink>
        {isAdmin && (
          <NavLink
            className={({ isActive }) => (isActive ? styles.active : undefined)}
            onClick={closeMenu}
            to="/register-supporter"
          >
            Create Supporter
          </NavLink>
        )}
      </nav>
    </aside>
  );
}
