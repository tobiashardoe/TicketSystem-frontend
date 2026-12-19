import styles from "./TicketFilters.module.css";

export default function TicketFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
}) {
  return (
    <div className={styles.filters}>
      <input
        type="search"
        value={search}
        onChange={(evt) => onSearchChange(evt.target.value)}
        placeholder="search tickets"
      />
      <select
        id="status"
        value={status}
        onChange={(evt) => onStatusChange(evt.target.value)}
      >
        <option value="ALL">All statuses</option>
        <option value="OPEN">Open </option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="CLOSED">Closed</option>
      </select>
      <select
        id="priority"
        value={priority}
        onChange={(evt) => onPriorityChange(evt.target.value)}
      >
        <option value="ALL">All priorities</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>
    </div>
  );
}
