import { useState } from "react";
import Login from "./pages/Login";
import Tasks from "./pages/Tasks";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  return loggedIn ? (
    <Tasks />
  ) : (
    <Login onLogin={() => setLoggedIn(true)} />
  );
}

export default App;
