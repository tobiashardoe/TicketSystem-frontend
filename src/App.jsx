import TicketDetails from "./components/Tickets/TicketDetails.jsx";
import TicketList from "./components/Tickets/TicketList.jsx";
import facade from "./services/apiFacade.js";
import LogIn from "./components/User/LogIn.jsx";
import TicketForm from "./components/Tickets/TicketForm.jsx";
import Layout from "./components/Navigation/Layout.jsx";
import RegistrationForm from "./components/User/RegistrationForm.jsx";
import Profile from "./components/User/Profile.jsx";
import Home from "./components/Navigation/Home.jsx";
import { useState } from "react";
import { Route, Routes, useNavigate, Link, useLocation } from "react-router";

function App() {
  const [loggedIn, setLoggedIn] = useState(facade.loggedIn());
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const navigate = useNavigate();
  const location = useLocation();

  const login = async (email, password) => {
    const res = await facade.login(email, password);
    setLoggedIn(true);
    setUser(res.user);
    navigate(`/tickets`, { replace: true });
  };

  const logout = () => {
    facade.logout();
    setUser(null);
    setLoggedIn(false);
    navigate(`/login`, { replace: true });
  };

  const signup = (name, email, password) => {
    return facade.signup(name, email, password).then((res) => {
      setLoggedIn(true);
      setUser(res.user);
      navigate(`/tickets`, { replace: true });
    });
  };

  const registerSupporter = (name, email, password) => {
    return facade.registerSupporter(name, email, password);
  };

  return (
    <Routes>
      <Route
        element={
          loggedIn ? (
            <Layout user={user} loggedIn={loggedIn} logout={logout} />
          ) : (
            <LogIn login={login} signup={signup} />
          )
        }
      >
        <Route
          path="/tickets/new"
          element={
            facade.hasUserAccess("USER", loggedIn) ? (
              <TicketForm />
            ) : (
              <>
                <p>You do not have access to this site</p>
                <Link to="/tickets">Click here to return to ticketlist</Link>
              </>
            )
          }
        />

        <Route path="/profile" element={<Profile user={user} />} />

        <Route
          path="/tickets/:id/edit"
          element={
            facade.hasUserAccess("USER", loggedIn) ||
            facade.hasUserAccess("ADMIN", loggedIn) ? (
              <TicketForm />
            ) : (
              <>
                <p>You do not have access to edit this ticket</p>
                <Link to="/tickets">Click here to return to ticketlist</Link>
              </>
            )
          }
        />

        <Route
          path="/tickets/:id"
          element={<TicketDetails user={user} loggedIn={loggedIn} />}
        />

        <Route
          path="/register-supporter"
          element={
            facade.hasUserAccess("ADMIN", loggedIn) ? (
              <RegistrationForm
                onRegister={registerSupporter}
                supporterCreation={true}
              />
            ) : (
              <>
                <p>You do not have access to this site</p>
              </>
            )
          }
        />

        <Route
          path="/tickets/"
          element={<TicketList key={location.key} loggedIn={loggedIn} />}
        />
      </Route>

      <Route path="/login" element={<LogIn login={login} />} />

      <Route
        path="/register"
        element={<RegistrationForm onRegister={signup} />}
      />

      <Route
        path="/"
        element={<Home user={user} loggedIn={loggedIn} logout={logout} />}
      />
    </Routes>
  );
}

export default App;
