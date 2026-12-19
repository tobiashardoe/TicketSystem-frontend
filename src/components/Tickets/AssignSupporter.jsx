import facade from "../../services/apiFacade.js";
import styles from "./AssignSupporter.module.css";
import { useState, useEffect } from "react";

export default function AssignSupporter({ ticketId, user, onAssigned }) {
  const [supporters, setSupporters] = useState([]);
  const [selectedSupporter, setSelectedSupporter] = useState("");

  useEffect(() => {
    if (user.role === "ADMIN") {
      facade
        .getSupporters()
        .then((s) => setSupporters(s))
        .catch((error) => {
          console.error(error);
        });
    }
  }, [user.role]);

  const selfAssign = () => {
    facade
      .assignSupporter(ticketId, user.id)
      .then(() => onAssigned())
      .catch((error) => console.error(error));
  };

  const assignSelectedSupporter = () => {
    if (!selectedSupporter) {
      return;
    }
    facade
      .assignSupporter(ticketId, selectedSupporter)
      .then(() => onAssigned())
      .catch((error) => console.error(error));
  };

  const onChange = (evt) => {
    setSelectedSupporter(evt.target.value);
  };

  return user.role === "ADMIN" ? (
    <div className={styles.assignSupporter}>
      <select id="supporters" value={selectedSupporter} onChange={onChange}>
        <option value="" disabled>
          Choose supporter
        </option>
        {supporters.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}{" "}
          </option>
        ))}
      </select>
      <button
        className={styles.assignButton}
        onClick={assignSelectedSupporter}
        disabled={!selectedSupporter}
      >
        Assign supporter
      </button>
    </div>
  ) : (
    <button className={styles.assignButton} onClick={selfAssign}>
      Assign to me
    </button>
  );
}
