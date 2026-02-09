import DashboardInfo from "../components/DashboardInfo";
import Statuscard from "../components/Statuscard";

function Dashboard({ setPage }) {
  const username = "Demo User";

  const statusData = [
    { icon: "📚", name: "Courses Enrolled", numb: "0", variant: "purple" },
    { icon: "✓", name: "Tasks Completed", numb: "0", variant: "green" },
    { icon: "🔥", name: "Current Streak", numb: "1", variant: "orange" },
    { icon: "📅", name: "Upcoming", numb: "0", variant: "blue" },
  ];

  return (
    <div className="task-page">
      {/* HEADER SECTION */}
      <DashboardInfo username={username} />

      {/* STATS OVERVIEW */}
      <div className='stats-grid'>
        {statusData.map((status, index) => (
          <Statuscard
            key={index}
            icon={status.icon}
            name={status.name}
            numb={status.numb}
            variant={status.variant}
          />
        ))}
      </div>

      <div className="dashboard-section">
        <h2 className="dashboard-title-h2">Your Enrolled Courses</h2>

        {/* EMPTY COURSES STATE */}
        <div className="task-card empty-state-card">
          <p className="empty-state-text">
            You haven't enrolled in any courses yet!
          </p>
          <button className="task-btn browse-courses-btn-large" onClick={() => setPage('courses')}>
            Browse Courses
          </button>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="dashboard-bottom-grid">

        {/* RECENT TASKS */}
        <div className="task-card recent-tasks-card">
          <h3 className="recent-tasks-title">Recent Tasks</h3>
          <div className="divider-horizontal"></div>
        </div>

        {/* SIDE ACTIONS & PROGRESS */}
        <div className="side-actions-container">
          <button className="task-btn full-width-btn" onClick={() => setPage('courses')}>
            Browse Courses
          </button>

          <button
            className="secondary-btn"
            onClick={() => setPage('tasks')}
          >
            Manage Tasks
          </button>

          <div className="task-card progress-card">
            <span className="progress-label">Your learning journey</span>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: '0%' }}></div>
            </div>
            <span className="progress-percentage-text">0% to next level</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard;
