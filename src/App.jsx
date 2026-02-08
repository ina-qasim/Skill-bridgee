import { useState } from "react";
import Navbar from "./components/Navbar";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import Task from "./pages/Task";
import Login from "./pages/Login";
import Enrolled from "./pages/Enrolled";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");
  const [selectedCourse, setSelectedCourse] = useState(null);

  // console current page to help with debugging
  console.log("Current Page:", page);

  const handleCourseClick = (course) => {
    setSelectedCourse(course);
    setPage("enrolled");
  };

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
          <Courses setPage={setPage} onCourseClick={handleCourseClick} />
        </>
      )}

      {/* 4. Enrolled (Course Details) Page */}
      {page === "enrolled" && (
        <>
          <Navbar username={user ? user.name : "Demo User"} onNavigate={setPage} activePage={page} />
          <Enrolled course={selectedCourse} setPage={setPage} />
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

