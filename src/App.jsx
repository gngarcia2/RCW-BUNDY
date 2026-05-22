import React, { useState, useEffect } from 'react'
import { Moon, Sun, LayoutDashboard, ShieldCheck } from 'lucide-react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import AttendanceTracker from './pages/AttendanceTracker'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('login')

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      // admin role → admin dashboard, staff/intern → regular dashboard
      setCurrentPage(userData.role === 'admin' ? 'admin' : 'dashboard')
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setCurrentPage(userData.role === 'admin' ? 'admin' : 'dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    setCurrentPage('login')
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const isStaff = user?.isAdmin && user?.role !== 'admin'

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">

        {user && (
          <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  RCW Attendance System
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Research and Creative Work Division
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-gray-700 dark:text-gray-300 text-sm font-medium hidden sm:block">
                  {user.fullName}
                </span>

                {/* Staff: toggle between Dashboard and Admin Panel */}
                {isStaff && currentPage !== 'admin' && (
                  <button
                    onClick={() => setCurrentPage('admin')}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    <ShieldCheck size={15} />
                    Admin Panel
                  </button>
                )}
                {isStaff && currentPage === 'admin' && (
                  <button
                    onClick={() => setCurrentPage('dashboard')}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                  >
                    <LayoutDashboard size={15} />
                    My Dashboard
                  </button>
                )}

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                >
                  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            </div>
          </header>
        )}

        <main className={user ? 'pt-8' : ''}>
          {currentPage === 'login' && <Login onLogin={handleLogin} />}
          {currentPage === 'dashboard' && (
            <Dashboard user={user} onNavigate={setCurrentPage} />
          )}
          {currentPage === 'attendance' && (
            <AttendanceTracker user={user} onNavigate={setCurrentPage} />
          )}
          {currentPage === 'admin' && (
            <AdminDashboard user={user} onNavigate={setCurrentPage} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
