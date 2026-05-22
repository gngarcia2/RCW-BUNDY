import React, { useState, useEffect } from 'react'
import { Search, Download, Eye, Trash2, BarChart3, Users, Clock, AlertCircle, RefreshCw, UserPlus, KeyRound, ShieldOff, ShieldCheck, X } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { getAttendanceFromSheets } from '../utils/api'
import { getUsers, updateUserPassword, toggleUserActive, addUser, removeUser } from '../data/users'

export default function AdminDashboard({ user, onNavigate }) {
  const [attendance, setAttendance] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDate, setFilterDate] = useState('')
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [showPhotoModal, setShowPhotoModal] = useState(false)
  const [stats, setStats] = useState({
    totalInterns: 0,
    presentToday: 0,
    lateToday: 0,
    averageHours: 0
  })
  const [syncStatus, setSyncStatus] = useState('')
  const [activeTab, setActiveTab] = useState('attendance')

  // Users management state
  const [usersList, setUsersList] = useState([])
  const [editingPasswordId, setEditingPasswordId] = useState(null)
  const [newPassword, setNewPassword] = useState('')
  const [pwError, setPwError] = useState('')
  const [showAddUser, setShowAddUser] = useState(false)
  const [newUserForm, setNewUserForm] = useState({ fullName: '', email: '', role: 'intern', password: '' })
  const [addUserError, setAddUserError] = useState('')

  useEffect(() => {
    loadAttendance()
    setUsersList(getUsers())
  }, [])

  useEffect(() => {
    filterAttendance()
  }, [attendance, searchTerm, filterDate])

  useEffect(() => {
    calculateStats()
  }, [attendance])

  const loadAttendance = async () => {
    // Always load local data first for immediate display
    try {
      const local = JSON.parse(localStorage.getItem('attendance') || '[]')
      setAttendance(local)
    } catch (error) {
      console.error('Error loading local attendance:', error)
    }

    // Then try to pull the authoritative data from Google Sheets
    setSyncStatus('syncing')
    const result = await getAttendanceFromSheets()
    if (result.success && Array.isArray(result.data)) {
      setAttendance(result.data)
      localStorage.setItem('attendance', JSON.stringify(result.data))
      setSyncStatus('synced')
    } else {
      setSyncStatus('error')
    }
  }

  const filterAttendance = () => {
    let filtered = attendance

    if (searchTerm) {
      filtered = filtered.filter(a =>
        a.internName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.internId.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterDate) {
      filtered = filtered.filter(a => a.date === filterDate)
    }

    setFilteredData(filtered.sort((a, b) => new Date(b.date) - new Date(a.date)))
  }

  const calculateStats = () => {
    const today = format(new Date(), 'yyyy-MM-dd')
    const todayRecords = attendance.filter(a => a.date === today && a.timeIn)
    const uniqueInterns = new Set(attendance.map(a => a.internId)).size
    const lateCount = todayRecords.filter(a => a.isLate).length
    const totalHours = todayRecords.reduce((sum, a) => {
      if (a.timeIn && a.timeOut) {
        const timeIn = new Date(`${a.date}T${a.timeIn}`)
        const timeOut = new Date(`${a.date}T${a.timeOut}`)
        return sum + (timeOut - timeIn) / (1000 * 60 * 60)
      }
      return sum
    }, 0)

    setStats({
      totalInterns: uniqueInterns,
      presentToday: todayRecords.length,
      lateToday: lateCount,
      averageHours: todayRecords.length > 0 ? (totalHours / todayRecords.length).toFixed(1) : 0
    })
  }

  const deleteRecord = (id) => {
    if (confirm('Are you sure you want to delete this record?')) {
      const updated = attendance.filter(a => a.id !== id)
      setAttendance(updated)
      localStorage.setItem('attendance', JSON.stringify(updated))
    }
  }

  const exportToCSV = () => {
    const headers = ['Intern ID', 'Intern Name', 'Email', 'Date', 'Time In', 'Time Out', 'Hours', 'Late', 'Device']
    const rows = filteredData.map(a => {
      let hours = 0
      if (a.timeIn && a.timeOut) {
        const timeIn = new Date(`${a.date}T${a.timeIn}`)
        const timeOut = new Date(`${a.date}T${a.timeOut}`)
        hours = ((timeOut - timeIn) / (1000 * 60 * 60)).toFixed(2)
      }
      return [
        a.internId,
        a.internName,
        a.email || '',
        a.date,
        a.timeIn || '-',
        a.timeOut || '-',
        hours || '-',
        a.isLate ? 'Yes' : 'No',
        a.device || '-'
      ]
    })

    let csv = headers.join(',') + '\n'
    rows.forEach(row => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\n'
    })

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `attendance-${format(new Date(), 'yyyy-MM-dd')}.csv`
    a.click()
  }

  const handleChangePassword = (userId) => {
    if (!newPassword.trim() || newPassword.length < 6) {
      setPwError('Password must be at least 6 characters.')
      return
    }
    updateUserPassword(userId, newPassword)
    setEditingPasswordId(null)
    setNewPassword('')
    setPwError('')
    setUsersList(getUsers())
  }

  const handleToggleActive = (userId) => {
    toggleUserActive(userId)
    setUsersList(getUsers())
  }

  const handleAddUser = (e) => {
    e.preventDefault()
    setAddUserError('')
    if (!newUserForm.fullName.trim() || !newUserForm.email.trim() || !newUserForm.password.trim()) {
      setAddUserError('All fields are required.')
      return
    }
    if (newUserForm.password.length < 6) {
      setAddUserError('Password must be at least 6 characters.')
      return
    }
    if (getUsers().some(u => u.email.toLowerCase() === newUserForm.email.toLowerCase())) {
      setAddUserError('A user with this email already exists.')
      return
    }
    addUser({
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      email: newUserForm.email.trim(),
      password: newUserForm.password,
      fullName: newUserForm.fullName.trim(),
      role: newUserForm.role,
      isAdmin: newUserForm.role === 'admin' || newUserForm.role === 'staff',
      isActive: true,
      department: 'Research and Creative Work'
    })
    setNewUserForm({ fullName: '', email: '', role: 'intern', password: '' })
    setShowAddUser(false)
    setUsersList(getUsers())
  }

  const handleRemoveUser = (userId, fullName) => {
    if (confirm(`Remove ${fullName} permanently? This cannot be undone.`)) {
      removeUser(userId)
      setUsersList(getUsers())
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Sync Status Bar */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
        <div className="flex items-center gap-3">
          {syncStatus === 'syncing' && (
            <span className="text-sm text-blue-600 flex items-center gap-1">
              <RefreshCw size={14} className="animate-spin" /> Syncing with Google Sheets...
            </span>
          )}
          {syncStatus === 'synced' && (
            <span className="text-sm text-green-600">Synced with Google Sheets</span>
          )}
          {syncStatus === 'error' && (
            <span className="text-sm text-orange-500">Showing local data (Sheets unavailable)</span>
          )}
          <button
            onClick={loadAttendance}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition"
            title="Refresh from Google Sheets"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('attendance')}
          className={`px-5 py-2.5 text-sm font-semibold rounded-t-lg transition ${
            activeTab === 'attendance'
              ? 'bg-white border border-b-white border-gray-200 text-blue-600 -mb-px'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Attendance Records
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-5 py-2.5 text-sm font-semibold rounded-t-lg transition ${
            activeTab === 'users'
              ? 'bg-white border border-b-white border-gray-200 text-blue-600 -mb-px'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Manage Users
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="space-y-6">
          {/* Add User */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Registered Users</h2>
              <button
                onClick={() => { setShowAddUser(v => !v); setAddUserError('') }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium"
              >
                <UserPlus size={16} />
                {showAddUser ? 'Cancel' : 'Add User'}
              </button>
            </div>

            {showAddUser && (
              <form onSubmit={handleAddUser} className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-5 space-y-3">
                <h3 className="font-semibold text-blue-800 mb-1">New User</h3>
                {addUserError && (
                  <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded p-2">{addUserError}</p>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={newUserForm.fullName}
                      onChange={e => setNewUserForm(f => ({ ...f, fullName: e.target.value }))}
                      placeholder="Juan dela Cruz"
                      className="input-field text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={newUserForm.email}
                      onChange={e => setNewUserForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="name@up.edu.ph"
                      className="input-field text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Role</label>
                    <select
                      value={newUserForm.role}
                      onChange={e => setNewUserForm(f => ({ ...f, role: e.target.value }))}
                      className="input-field text-sm"
                    >
                      <option value="intern">Intern (attendance only)</option>
                      <option value="staff">Staff (attendance + admin panel)</option>
                      <option value="admin">Admin (admin panel only)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Initial Password</label>
                    <input
                      type="text"
                      value={newUserForm.password}
                      onChange={e => setNewUserForm(f => ({ ...f, password: e.target.value }))}
                      placeholder="min. 6 characters"
                      className="input-field text-sm"
                      required
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary text-sm px-6 py-2">
                  Add User
                </button>
              </form>
            )}

            {/* User Cards */}
            <div className="space-y-3">
              {usersList.map(u => (
                <div key={u.id} className={`border rounded-lg p-4 transition ${u.isActive ? 'border-gray-200' : 'border-gray-100 bg-gray-50 opacity-60'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${
                        u.role === 'admin' ? 'bg-purple-600' : u.role === 'staff' ? 'bg-blue-600' : 'bg-green-600'
                      }`}>
                        {u.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{u.fullName}</p>
                        <p className="text-xs text-gray-500">{u.email}</p>
                        <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                          u.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                          u.role === 'staff' ? 'bg-blue-100 text-blue-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {u.role}
                        </span>
                        {!u.isActive && (
                          <span className="ml-1 inline-block text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-500 font-medium">
                            Inactive
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        onClick={() => {
                          setEditingPasswordId(editingPasswordId === u.id ? null : u.id)
                          setNewPassword('')
                          setPwError('')
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition"
                      >
                        <KeyRound size={13} />
                        Change Password
                      </button>
                      <button
                        onClick={() => handleToggleActive(u.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition ${
                          u.isActive
                            ? 'text-orange-700 bg-orange-50 border-orange-200 hover:bg-orange-100'
                            : 'text-green-700 bg-green-50 border-green-200 hover:bg-green-100'
                        }`}
                      >
                        {u.isActive ? <ShieldOff size={13} /> : <ShieldCheck size={13} />}
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleRemoveUser(u.id, u.fullName)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition"
                      >
                        <X size={13} />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Inline Password Change */}
                  {editingPasswordId === u.id && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      {pwError && <p className="text-red-600 text-xs mb-2">{pwError}</p>}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newPassword}
                          onChange={e => { setNewPassword(e.target.value); setPwError('') }}
                          placeholder="New password (min. 6 characters)"
                          className="input-field text-sm flex-1"
                          autoFocus
                        />
                        <button
                          onClick={() => handleChangePassword(u.id)}
                          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition font-medium"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => { setEditingPasswordId(null); setNewPassword(''); setPwError('') }}
                          className="px-3 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg hover:bg-gray-200 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
      <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="card slide-up">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Interns</p>
              <p className="text-3xl font-bold text-blue-600">{stats.totalInterns}</p>
            </div>
            <Users className="text-blue-600" size={32} />
          </div>
        </div>

        <div className="card slide-up">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Present Today</p>
              <p className="text-3xl font-bold text-green-600">{stats.presentToday}</p>
            </div>
            <Clock className="text-green-600" size={32} />
          </div>
        </div>

        <div className="card slide-up">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Late Today</p>
              <p className="text-3xl font-bold text-orange-600">{stats.lateToday}</p>
            </div>
            <AlertCircle className="text-orange-600" size={32} />
          </div>
        </div>

        <div className="card slide-up">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Avg Hours/Day</p>
              <p className="text-3xl font-bold text-purple-600">{stats.averageHours}h</p>
            </div>
            <BarChart3 className="text-purple-600" size={32} />
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 slide-up">
        <h2 className="text-xl font-bold mb-4">Search & Filter</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search by Name or ID
            </label>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="John Doe or intern-001"
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Date
            </label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="input-field"
            />
          </div>

          <div className="flex items-end gap-2">
            <button
              onClick={exportToCSV}
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              <Download size={18} />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden slide-up">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Intern</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Time In</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Time Out</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Hours</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((record) => {
                  let hours = 0
                  if (record.timeIn && record.timeOut) {
                    const timeIn = new Date(`${record.date}T${record.timeIn}`)
                    const timeOut = new Date(`${record.date}T${record.timeOut}`)
                    hours = ((timeOut - timeIn) / (1000 * 60 * 60)).toFixed(2)
                  }

                  return (
                    <tr key={record.id} className="border-b hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-sm">
                        <p className="font-semibold text-gray-900">{record.internName}</p>
                        <p className="text-xs text-gray-500">{record.internId}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {record.email || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {format(parseISO(record.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">
                        {record.timeIn || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">
                        {record.timeOut || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-600">
                        {hours || '-'}h
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {record.isLate ? (
                          <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-semibold">
                            Late
                          </span>
                        ) : record.timeIn ? (
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                            Present
                          </span>
                        ) : (
                          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                            Absent
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedRecord(record)
                            setShowPhotoModal(true)
                          }}
                          className="text-blue-600 hover:text-blue-800 transition"
                          title="View Photos"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => deleteRecord(record.id)}
                          className="text-red-600 hover:text-red-800 transition"
                          title="Delete Record"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                    No attendance records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Photo Modal */}
      {showPhotoModal && selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold">
                {selectedRecord.internName} - {format(parseISO(selectedRecord.date), 'MMM dd, yyyy')}
              </h2>
              <button
                onClick={() => setShowPhotoModal(false)}
                className="text-gray-600 hover:text-gray-800"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {selectedRecord.photoTimeIn && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-green-600">
                    Time In Photo - {selectedRecord.timeIn}
                  </h3>
                  <img
                    src={selectedRecord.photoTimeIn}
                    alt="Time In"
                    className="w-full rounded-lg border-2 border-green-200"
                  />
                </div>
              )}

              {selectedRecord.photoTimeOut && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-blue-600">
                    Time Out Photo - {selectedRecord.timeOut}
                  </h3>
                  <img
                    src={selectedRecord.photoTimeOut}
                    alt="Time Out"
                    className="w-full rounded-lg border-2 border-blue-200"
                  />
                </div>
              )}

              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h4 className="font-semibold mb-3">Record Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Device:</span>
                    <span className="font-semibold">{selectedRecord.device || 'Unknown'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold">
                      {selectedRecord.isLate ? '⚠️ Late' : '✓ On Time'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border-t p-6">
              <button
                onClick={() => setShowPhotoModal(false)}
                className="w-full btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      </>
      )}
    </div>
  )
}
