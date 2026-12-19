import facade from "../../services/apiFacade.js";
import styles from "./TicketForm.module.css";
import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router";

export default function TicketForm() {
  const [ticket, setTicket] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
  });
  const navigate = useNavigate();
  const { id } = useParams();
  const [error, setError] = useState("");

  const performTicket = (evt) => {
    setError("");
    evt.preventDefault();
    if (!id) {
      facade
        .makeTicket(ticket)
        .then((createdTicket) => {
          navigate(`/tickets/${createdTicket.id}`, { replace: true });
        })
        .catch((error) => {
          console.error(error);
          setError("Failed to create ticket. Please try again.");
        });
    } else {
      facade
        .updateTicket(id, ticket)
        .then((updatedTicket) => {
          navigate(`/tickets/${updatedTicket.id}`, { replace: true });
        })
        .catch((error) => {
          console.error(error);
          setError("Failed to update ticket. Please try again.");
        });
    }
  };

  const onChange = (evt) => {
    setTicket({
      ...ticket,
      [evt.target.id]: evt.target.value,
    });
  };

  useEffect(() => {
    if (id) {
      facade
        .getTicketById(id)
        .then((data) => setTicket(data))
        .catch((error) => {
          console.error(error);
        });
    }
  }, [id]);

  return (
    <>
      <Link className={styles.backLink} to="/tickets">
        ← Back to tickets
      </Link>
      <form className={styles.ticketForm} onSubmit={performTicket}>
        {id ? <h1>Edit Ticket #{id}</h1> : <h1>Create Ticket</h1>}
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          value={ticket.title}
          onChange={onChange}
        />
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={ticket.description}
          onChange={onChange}
          label="Describe your issue"
        />
        <label htmlFor="priority">Priority</label>
        <select id="priority" value={ticket.priority} onChange={onChange}>
          <option value="LOW">LOW </option>
          <option value="MEDIUM">MEDIUM </option>
          <option value="HIGH">HIGH </option>
        </select>
        {error && <p className={styles.error}>{error}</p>}
        {id ? (
          <button type="submit">Update ticket</button>
        ) : (
          <button type="submit">Create ticket</button>
        )}
      </form>
    </>
  );
}
