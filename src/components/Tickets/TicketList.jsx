import facade from "../../services/apiFacade.js";
import TicketFilters from "./TicketFilters.jsx";
import styles from "./TicketList.module.css";
import badgeStyles from "./TicketBadge.module.css";
import { useState, useEffect } from "react";
import { Link } from "react-router";

export default function TicketList({ loggedIn }) {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [priority, setPriority] = useState("ALL");
  const searchText = search.toLowerCase();

  const filterTickets = tickets.filter((t) => {
    const supporterName =
      t.assignedTo === null ? "Not assigned" : t.assignedTo.name;
    const matchesSearch =
      String(t.id).toLowerCase().includes(searchText) ||
      t.title.toLowerCase().includes(searchText) ||
      supporterName.toLowerCase().includes(searchText);
    const matchesStatus = status === "ALL" || t.status === status;
    const matchesPriority = priority === "ALL" || t.priority === priority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  useEffect(() => {
    facade
      .fetchData()
      .then((tickets) => setTickets(tickets))
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <section className={styles.ticketList}>
      <div className={styles.heading}>
        {facade.hasUserAccess("USER", loggedIn) ? (
          <h1>My Tickets</h1>
        ) : (
          <h1>Tickets</h1>
        )}
        {facade.hasUserAccess("USER", loggedIn) && (
          <Link className={styles.createTicket} to="/tickets/new">
            + Create Ticket{" "}
          </Link>
        )}
      </div>
      <TicketFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        priority={priority}
        onPriorityChange={setPriority}
      />
      <div className={styles.tableContainer}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Supporter</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filterTickets.map((t) => {
              return (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.title}</td>
                  <td>
                    <span
                      className={`${badgeStyles.badge} 
                            ${t.status === "OPEN" ? badgeStyles.open : ""}
                            ${t.status === "IN_PROGRESS" ? badgeStyles.inProgress : ""}
                            ${t.status === "CLOSED" ? badgeStyles.closed : ""}`}
                    >
                      {t.status.replace("_", " ")}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`${badgeStyles.badge} 
                            ${t.priority === "HIGH" ? badgeStyles.high : ""} 
                            ${t.priority === "MEDIUM" ? badgeStyles.medium : ""} 
                            ${t.priority === "LOW" ? badgeStyles.low : ""}`}
                    >
                      {t.priority}
                    </span>
                  </td>
                  <td>
                    {t.assignedTo === null ? "Not assigned" : t.assignedTo.name}
                  </td>
                  <td>
                    <Link to={`/tickets/${t.id}`}>View ticket</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={styles.mobileTickets}>
        {filterTickets.map((t) => {
          return (
            <table key={t.id} className={styles.mobileTicket}>
              <tbody>
                <tr>
                  <th>ID</th>
                  <td>{t.id}</td>
                </tr>
                <tr>
                  <th scope="row">Title</th>
                  <td>{t.title}</td>
                </tr>
                <tr>
                  <th>Status</th>
                  <td>
                    <span
                      className={`${badgeStyles.badge} 
                            ${t.status === "OPEN" ? badgeStyles.open : ""}
                            ${t.status === "IN_PROGRESS" ? badgeStyles.inProgress : ""}
                            ${t.status === "CLOSED" ? badgeStyles.closed : ""}`}
                    >
                      {t.status.replace("_", " ")}
                    </span>
                  </td>
                </tr>
                <tr>
                  <th>Priority</th>
                  <td>
                    <span
                      className={`${badgeStyles.badge} 
                            ${t.priority === "HIGH" ? badgeStyles.high : ""} 
                            ${t.priority === "MEDIUM" ? badgeStyles.medium : ""} 
                            ${t.priority === "LOW" ? badgeStyles.low : ""}`}
                    >
                      {t.priority}
                    </span>
                  </td>
                </tr>
                <tr>
                  <th>Supporter</th>
                  <td>
                    {t.assignedTo === null ? "Not assigned" : t.assignedTo.name}
                  </td>
                </tr>
                <tr>
                  <th>Action</th>
                  <td>
                    <Link to={`/tickets/${t.id}`}>View ticket</Link>
                  </td>
                </tr>
              </tbody>
            </table>
          );
        })}
      </div>
    </section>
  );
}
