function DashboardInfo({ username }) {
  return (
    <div className="DashboardInfo" style={{ padding: '0', marginBottom: '32px' }}>
      <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '8px' }}>
        Welcome back, <span style={{ color: '#ff7e1d' }}>{username}</span>
      </h2>
      <p style={{ color: '#666', fontSize: '18px' }}>
        Continue your learning journey and manage your tasks
      </p>
    </div>
  )
}

export default DashboardInfo
