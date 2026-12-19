import styles from "./Comment.module.css";
import badgeStyles from "../Tickets/TicketBadge.module.css";

export default function Comment({ comment, user }) {
  const ownComment = user !== null && comment.author.id === user.id;

  return (
    <article className={styles.comment}>
      <p>
        {" "}
        <strong>{comment.author.name}</strong>
        <span
          className={`${badgeStyles.roleBadge} ${
            comment.author.role === "ADMIN"
              ? badgeStyles.adminBadge
              : comment.author.role === "SUPPORT"
                ? badgeStyles.supportBadge
                : ""
          }`}
        >
          {ownComment ? "YOU" : comment.author.role}
        </span>
      </p>
      <p> {comment.message}</p>
    </article>
  );
}
