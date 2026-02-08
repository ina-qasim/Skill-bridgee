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
      <div className='stats-grid' style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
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

      <div style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Your Enrolled Courses</h2>

        {/* EMPTY COURSES STATE */}
        <div className="task-card" style={{
          padding: '60px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          textAlign: 'center',
          background: 'white'
        }}>
          <p style={{ fontSize: '18px', color: '#64748b', fontWeight: '600' }}>
            You haven't enrolled in any courses yet!
          </p>
          <button className="task-btn" style={{ padding: '14px 40px' }} onClick={() => setPage('courses')}>
            Browse Courses
          </button>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.8fr 1fr',
        gap: '32px',
        alignItems: 'start'
      }}>

        {/* RECENT TASKS */}
        <div className="task-card" style={{ minHeight: '180px' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Recent Tasks</h3>
          <div style={{ width: '100%', height: '1px', background: '#f1f5f9' }}></div>
        </div>

        {/* SIDE ACTIONS & PROGRESS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <button className="task-btn" style={{ width: '100%', height: '56px' }} onClick={() => setPage('courses')}>
            Browse Courses
          </button>

          <button
            style={{
              width: '100%',
              height: '56px',
              background: '#e2e8f0',
              border: 'none',
              borderRadius: '12px',
              color: '#0f172a',
              fontWeight: '700',
              cursor: 'pointer'
            }}
            onClick={() => setPage('tasks')}
          >
            Manage Tasks
          </button>

          <div className="task-card" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            alignItems: 'center',
            padding: '24px'
          }}>
            <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '600' }}>Your learning journey</span>
            <div style={{ width: '100%', height: '10px', background: '#f1f5f9', borderRadius: '100px', overflow: 'hidden' }}>
              <div style={{ width: '0%', height: '100%', background: '#ff7e1d' }}></div>
            </div>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>0% to next level</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard;
