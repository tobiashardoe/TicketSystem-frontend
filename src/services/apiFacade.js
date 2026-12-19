const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const LOGIN_ENDPOINT = "auth/login"
const REGISTER_ENDPOINT = "auth/register"


function handleHttpErrors(res) {
if (!res.ok) {
  return Promise.reject({ status: res.status, fullError: res.json() })
}
return res.json()
}

const setToken = (token) => {
    localStorage.setItem('jwtToken', token)
  }
const getToken = () => {
  return localStorage.getItem('jwtToken')
}
const loggedIn = () => {
  const loggedIn = getToken() != null;
  return loggedIn;
}
const logout = () => {
  localStorage.removeItem("jwtToken");
  localStorage.removeItem("user");
}

const login = (email, password) => {

    const options = makeOptions("POST", false, {email, password});
    return fetch(`${API_BASE_URL}/${LOGIN_ENDPOINT}`, options)
        .then(handleHttpErrors)
        .then(res => { setToken(res.token);
            localStorage.setItem('user', JSON.stringify(res.user));
        return res
    })
 }

const signup = (name, email, password) => {

    const options = makeOptions("POST", false, {name, email, password});

    return fetch(`${API_BASE_URL}/${REGISTER_ENDPOINT}`, options)
    .then(handleHttpErrors)
    .then(res => { setToken(res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        return res;
    })
}

const registerSupporter = (name, email, password) => {

    const options = makeOptions("POST", true, {name, email, password});

    return fetch(`${API_BASE_URL}/supporters`, options)
    .then(handleHttpErrors);

}

const getSupporters = () => {

    const options = makeOptions("GET", true)

    return fetch(`${API_BASE_URL}/supporters`, options)
    .then(handleHttpErrors);
}

const assignSupporter = (id, supporterId) => {

    const options = makeOptions("PUT", true);

    return fetch(`${API_BASE_URL}/tickets/${id}/assign?supporterId=${supporterId}`, options)
    .then(handleHttpErrors);
}

const fetchData = () => {

    const options = makeOptions("GET", true);

    return fetch(`${API_BASE_URL}/tickets`, options)
    .then(handleHttpErrors)


  }

const makeTicket = (ticket) => {

    const options = makeOptions("POST", true, ticket);

    return fetch(`${API_BASE_URL}/tickets`, options)
    .then(handleHttpErrors);

}

const getTicketById = (id) => {

    const options = makeOptions("GET", true);

    return fetch(`${API_BASE_URL}/tickets/${id}`, options)
    .then(handleHttpErrors);

}

const updateTicket = (id, ticket) => {

    const options = makeOptions("PUT", true, ticket);

    return fetch(`${API_BASE_URL}/tickets/${id}`, options)
    .then(handleHttpErrors);

}

const deleteTicket = (id) => {

    const options = makeOptions("DELETE", true);

    return fetch(`${API_BASE_URL}/tickets/${id}`, options)
    .then(res => {
        if(!res.ok) {
            throw new Error("Kunne ikke slette ticket");
        }
    return res
    })
}

const makeComment = ( id, message ) => {

    const options = makeOptions("POST", true, { message });

    return fetch(`${API_BASE_URL}/tickets/${id}/comments`, options)
    .then(handleHttpErrors);

}

const getComments = (ticketId) => {

const options = makeOptions("GET", true);

return fetch(`${API_BASE_URL}/tickets/${ticketId}/comments`, options)
.then(handleHttpErrors);

}

const makeOptions= (method,addToken, body) =>{
  var opts = {
    method: method,
    headers: {
      "Content-type": "application/json",
      'Accept': 'application/json',
    }
  }

  if (addToken && loggedIn()) {
    opts.headers["Authorization"] = `Bearer ${getToken()}`;
  }
  if (body) {
    opts.body = JSON.stringify(body);
  }
  return opts;
}

const getUserRoles = () => {
    const token = getToken()
        if (token != null) {
            const payloadBase64 = getToken().split('.')[1]
            const decodedClaims = JSON.parse(window.atob(payloadBase64))
            const roles = decodedClaims.roles
            return roles
        } else return ""
    }

const hasUserAccess = (neededRole, loggedIn) => {
    const roles = getUserRoles().split(',')
        return loggedIn && roles.includes(neededRole)
    }

const facade = {
    makeOptions,
    //setToken,
    //getToken,
    loggedIn,
    login,
    logout,
    signup,
    fetchData,
    makeTicket,
    getTicketById,
    updateTicket,
    deleteTicket,
    makeComment,
    getComments,
    getUserRoles,
    hasUserAccess,
    registerSupporter,
    getSupporters,
    assignSupporter
}

export default facade;