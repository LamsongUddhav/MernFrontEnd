import { useState } from 'react'
import UserPage from './pages/UserPage'
import AdminPage from './pages/AdminPage'
import './App.css'

function App() {
  const [view, setView] = useState('user')

  return (
    <div className="app">
      <div className="view-switcher">
        <button
          onClick={() => setView('user')}
          className={view === 'user' ? 'active' : ''}
        >
          User View
        </button>
        <button
          onClick={() => setView('admin')}
          className={view === 'admin' ? 'active' : ''}
        >
          Admin View
        </button>
      </div>

      {view === 'user' ? <UserPage /> : <AdminPage />}
    </div>
  )
}

export default App