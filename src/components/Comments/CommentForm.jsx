import facade from "../../services/apiFacade.js";
import styles from "./CommentForm.module.css";
import { useState } from "react";

export default function CommentForm({ ticketId, onCommentCreated }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const performComment = (evt) => {
    setError("");
    evt.preventDefault();
    facade
      .makeComment(ticketId, message)
      .then(() => {
        setMessage("");
        onCommentCreated();
      })
      .catch((error) => {
        console.error(error);
        setError("Failed to create comment. Please try again.");
      });
  };

  const onChange = (evt) => {
    setMessage(evt.target.value);
  };

  return (
    <form className={styles.commentForm} onSubmit={performComment}>
      <textarea
        value={message}
        onChange={onChange}
        placeholder="Describe your update or reply..."
      />
      {error && <p className={styles.error}>{error}</p>}
      <button type="submit">Send comment</button>
    </form>
  );
}
