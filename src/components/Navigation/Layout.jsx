import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Footer from "./Footer.jsx";
import styles from "./Layout.module.css";
import { Outlet } from "react-router";
import { useState } from "react";

export default function Layout({ user, loggedIn, logout }) {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => {
    setOpenMenu((prev) => !prev);
  };

  const closeMenu = () => {
    setOpenMenu(false);
  };

  return (
    <div className={styles.layout}>
      <Navbar user={user} logout={logout} toggleMenu={toggleMenu} />
      <Sidebar loggedIn={loggedIn} openMenu={openMenu} closeMenu={closeMenu} />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
