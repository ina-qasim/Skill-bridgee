import React from 'react'

function Navbar({ username, onNavigate, activePage }) {
  const displayUser = username === "Najma" ? "Najma" : "Demo User";
  const displayEmail = username === "Najma" ? "najma@skillbridge.com" : "demo@skillbridge.com";

  return (
    <div className='main'>
      <div className='navcontent'>
        <div className="nav-cont">
          <div className="logo-section" onClick={() => onNavigate('dashboard')} style={{ cursor: 'pointer' }}>
            <img src="/logo.png" alt="SkillBridge Logo" style={{ width: '80px', height: 'auto' }} />
          </div>

          <div className='nav-items'>
            <li className={activePage === 'dashboard' ? 'nav-active' : ''} onClick={() => onNavigate('dashboard')}>Dashboard</li>
            <li className={activePage === 'courses' ? 'nav-active' : ''} onClick={() => onNavigate('courses')}>Courses</li>
            <li className={activePage === 'tasks' ? 'nav-active' : ''} onClick={() => onNavigate('tasks')}>Tasks</li>
            <div className='button'>
              <h3>
                {displayUser}
                <p>{displayEmail}</p>
              </h3>
              <button onClick={() => onNavigate("login")}>Logout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
