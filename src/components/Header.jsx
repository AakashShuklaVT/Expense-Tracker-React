import React from 'react'

const Header = () => {
  return (
    <header>
      <h2>Tracker</h2>
      <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--border-color)' }}></div>
      </div>
    </header>
  )
}

export default Header
