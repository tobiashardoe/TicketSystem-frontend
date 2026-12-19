import facade from "../../services/apiFacade.js";
import CommentForm from "../Comments/CommentForm.jsx";
import CommentList from "../Comments/CommentList.jsx";
import AssignSupporter from "./AssignSupporter.jsx";
import styles from "./TicketDetails.module.css";
import badgeStyles from "./TicketBadge.module.css";
import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";

export default function TicketDetails({ user, loggedIn }) {
  const [ticket, setTicket] = useState(undefined);
  const { id } = useParams();
  const navigate = useNavigate();

  const [comments, setComments] = useState([]);

  const loadComments = () => {
    facade
      .getComments(id)
      .then((data) => setComments(data))
      .catch((error) => {
        console.error(error);
      });
  };
  const loadTicket = () => {
    facade
      .getTicketById(id)
      .then((data) => {
        setTicket(data);
      })
      .catch((error) => {
        setTicket(null);
        console.error(error);
      });
  };

  const closeTicket = () => {
    facade
      .updateTicket(id, { status: "CLOSED" })
      .then((data) => setTicket(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    loadComments();
    loadTicket();
  }, [id]);

  const deleteTicket = () => {
    const confirm = window.confirm(
      "Are you sure you want to delete this ticket?",
    );

    if (!confirm) {
      return;
    }
    facade
      .deleteTicket(id)
      .then(() => navigate(`/tickets`, { replace: true }))
      .catch((error) => {
        console.error(error);
      });
  };

  if (ticket === undefined) {
    return <p>Loading ticket...</p>;
  }

  if (ticket === null) {
    return <p>Ticket not found</p>;
  }

  return (
    <section className={styles.ticketDetails}>
      <Link className={styles.backLink} to="/tickets">
        {" "}
        ← Back to tickets
      </Link>
      <div className={styles.ticketInfo}>
        <div className={styles.actions}>
          <h1>
            Ticket #{ticket.id} - {ticket.title}
          </h1>
          {(facade.hasUserAccess("USER", loggedIn) ||
            facade.hasUserAccess("ADMIN", loggedIn)) && (
            <>
              <Link
                className={styles.editTicket}
                to={`/tickets/${ticket.id}/edit`}
              >
                Edit ticket
              </Link>
              <button className={styles.deleteTicket} onClick={deleteTicket}>
                Delete Ticket
              </button>
            </>
          )}
        </div>
        <div className={styles.row}>
          <p className={styles.data}>
            Status:
            <span
              className={`${badgeStyles.badge} 
                            ${ticket.status === "OPEN" ? badgeStyles.open : ""}
                            ${ticket.status === "IN_PROGRESS" ? badgeStyles.inProgress : ""}
                            ${ticket.status === "CLOSED" ? badgeStyles.closed : ""}`}
            >
              {ticket.status.replace("_", " ")}
            </span>
            Priority:
            <span
              className={`${badgeStyles.badge} 
                            ${ticket.priority === "HIGH" ? badgeStyles.high : ""} 
                            ${ticket.priority === "MEDIUM" ? badgeStyles.medium : ""} 
                            ${ticket.priority === "LOW" ? badgeStyles.low : ""}`}
            >
              {ticket.priority}
            </span>
            Assigned supporter:{" "}
            {ticket.assignedTo === null
              ? "Not assigned"
              : ticket.assignedTo.name}
          </p>
          {(facade.hasUserAccess("SUPPORT", loggedIn) ||
            facade.hasUserAccess("ADMIN", loggedIn)) && (
            <AssignSupporter
              ticketId={ticket.id}
              user={user}
              onAssigned={loadTicket}
            />
          )}
        </div>
        <div className={styles.description}>
          <h2>Description</h2>
          <p>{ticket.description}</p>
        </div>
        <div className={styles.comments}>
          <h2>Comments</h2>
          <CommentList comments={comments} user={user} />
        </div>
        <div className={styles.makeComment}>
          <h2>Write a comment</h2>
          <CommentForm ticketId={id} onCommentCreated={loadComments} />
          {(facade.hasUserAccess("SUPPORT", loggedIn) ||
            facade.hasUserAccess("ADMIN", loggedIn)) &&
            ticket.status !== "CLOSED" && (
              <button className={styles.closeTicket} onClick={closeTicket}>
                Close Ticket
              </button>
            )}
        </div>
      </div>
    </section>
  );
}
