import { useState } from "react";
import Navbar from "./components/Navbar";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import Task from "./pages/Task";
import Login from "./pages/Login";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");

  // console current page to help with debugging
  console.log("Current Page:", page);

  return (
    <main className="container">
      {/* 1. Login Page */}
      {page === "login" && (
        <Login setUser={setUser} setPage={setPage} />
      )}

      {/* 2. Dashboard Page */}
      {page === "dashboard" && (
        <>
          <Navbar username={user ? user.name : "Demo User"} onNavigate={setPage} activePage={page} />
          <Dashboard setPage={setPage} />
        </>
      )}

      {/* 3. Courses Page */}
      {page === "courses" && (
        <>
          <Navbar username={user ? user.name : "Demo User"} onNavigate={setPage} activePage={page} />
          <Courses setPage={setPage} />
        </>
      )}

      {/* 5. Tasks Page */}
      {page === "tasks" && (
        <>
          <Navbar username={user ? user.name : "Demo User"} onNavigate={setPage} activePage={page} />
          <Task />
        </>
      )}
    </main>
  );
}

export default App;
