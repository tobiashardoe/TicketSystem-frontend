import styles from "./Profile.module.css";
import badgeStyles from "../Tickets/TicketBadge.module.css";

export default function Profile({ user }) {
  if (user === null) {
    return <p>Could not find user</p>;
  }

  return (
    <section className={styles.profile}>
      <h1>My Profile</h1>
      <p>Your account information</p>
      <div className={styles.info}>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>
          Role:
          <span
            className={`${badgeStyles.roleBadge} ${
              user.role === "ADMIN"
                ? badgeStyles.adminBadge
                : user.role === "SUPPORT"
                  ? badgeStyles.supportBadge
                  : ""
            }`}
          >
            {" "}
            {user.role}
          </span>
        </p>
      </div>
    </section>
  );
}
