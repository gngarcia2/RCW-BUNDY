import React, { useState, useEffect } from 'react'
import { Clock, History, KeyRound, Eye, EyeOff, CheckCircle } from 'lucide-react'
import { format } from 'date-fns'
import { updateUserPassword, findUserByEmail } from '../data/users'

export default function Dashboard({ user, onNavigate }) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [todayAttendance, setTodayAttendance] = useState(null)
  const [totalHours, setTotalHours] = useState(0)
  const [stats, setStats] = useState({
    daysPresent: 0,
    daysLate: 0,
    averageHours: 0
  })
  const [showChangePw, setShowChangePw] = useState(false)
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNext, setShowNext] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Load today's attendance
    loadTodayAttendance()
    loadStats()
  }, [])

  const loadTodayAttendance = () => {
    try {
      const attendance = JSON.parse(localStorage.getItem('attendance') || '[]')
      const today = format(new Date(), 'yyyy-MM-dd')
      const todayRecord = attendance.find(
        a => a.date === today && a.internId === user.id
      )
      setTodayAttendance(todayRecord || null)
      
      if (todayRecord && todayRecord.timeIn && todayRecord.timeOut) {
        const timeIn = new Date(`${todayRecord.date}T${todayRecord.timeIn}`)
        const timeOut = new Date(`${todayRecord.date}T${todayRecord.timeOut}`)
        const hours = (timeOut - timeIn) / (1000 * 60 * 60)
        setTotalHours(hours)
      }
    } catch (error) {
      console.error('Error loading attendance:', error)
    }
  }

  const loadStats = () => {
    try {
      const attendance = JSON.parse(localStorage.getItem('attendance') || '[]')
      const myRecords = attendance.filter(a => a.internId === user.id)
      
      const daysPresent = new Set(myRecords.map(a => a.date)).size
      const daysLate = myRecords.filter(a => a.isLate).length
      const totalHours = myRecords.reduce((sum, a) => {
        if (a.timeIn && a.timeOut) {
          const timeIn = new Date(`${a.date}T${a.timeIn}`)
          const timeOut = new Date(`${a.date}T${a.timeOut}`)
          return sum + (timeOut - timeIn) / (1000 * 60 * 60)
        }
        return sum
      }, 0)
      
      setStats({
        daysPresent,
        daysLate,
        averageHours: myRecords.length > 0 ? (totalHours / myRecords.length).toFixed(1) : 0
      })
    } catch (error) {
      console.error('Error loading stats:', error)
    }
  }

  const handleChangePw = (e) => {
    e.preventDefault()
    setPwError('')
    const stored = findUserByEmail(user.email)
    if (!stored || stored.password !== pwForm.current) {
      setPwError('Current password is incorrect.')
      return
    }
    if (pwForm.next.length < 6) {
      setPwError('New password must be at least 6 characters.')
      return
    }
    if (pwForm.next !== pwForm.confirm) {
      setPwError('New passwords do not match.')
      return
    }
    updateUserPassword(user.id, pwForm.next)
    setPwForm({ current: '', next: '', confirm: '' })
    setPwSuccess(true)
    setTimeout(() => { setPwSuccess(false); setShowChangePw(false) }, 2500)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl shadow-lg p-8 text-white mb-8 slide-up">
        <h2 className="text-3xl font-bold mb-2">Welcome, {user.fullName}!</h2>
        <p className="text-blue-100">Research and Creative Work Division</p>
        
        {/* Live Clock */}
        <div className="mt-6 text-center">
          <p className="text-blue-200 text-sm mb-2">Current Time</p>
          <p className="text-5xl font-bold font-mono">
            {format(currentTime, 'HH:mm:ss')}
          </p>
          <p className="text-blue-100 mt-2">
            {format(currentTime, 'EEEE, MMMM dd, yyyy')}
          </p>
        </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Time In/Out Card */}
        <div className="card slide-up">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="text-blue-600" size={28} />
            <h3 className="text-2xl font-bold">Time Tracking</h3>
          </div>
          
          {todayAttendance && todayAttendance.timeIn && (
            <div className="bg-green-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600">Time In</p>
              <p className="text-2xl font-bold text-green-600">
                {todayAttendance.timeIn}
              </p>
            </div>
          )}
          
          {todayAttendance && todayAttendance.timeOut && (
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600">Time Out</p>
              <p className="text-2xl font-bold text-blue-600">
                {todayAttendance.timeOut}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Hours worked: {totalHours.toFixed(2)}h
              </p>
            </div>
          )}
          
          {(!todayAttendance || !todayAttendance.timeIn) && (
            <button
              onClick={() => onNavigate('attendance')}
              className="w-full btn-primary py-3 font-semibold flex items-center justify-center gap-2"
            >
              <Clock size={20} />
              Time In
            </button>
          )}
          
          {todayAttendance && todayAttendance.timeIn && !todayAttendance.timeOut && (
            <button
              onClick={() => onNavigate('attendance')}
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-semibold flex items-center justify-center gap-2"
            >
              <Clock size={20} />
              Time Out
            </button>
          )}
        </div>

        {/* Stats Card */}
        <div className="card slide-up">
          <h3 className="text-xl font-bold mb-6">Your Statistics</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b">
              <span className="text-gray-600">Days Present</span>
              <span className="text-2xl font-bold text-blue-600">
                {stats.daysPresent}
              </span>
            </div>
            
            <div className="flex justify-between items-center pb-4 border-b">
              <span className="text-gray-600">Days Late</span>
              <span className="text-2xl font-bold text-orange-600">
                {stats.daysLate}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Average Hours/Day</span>
              <span className="text-2xl font-bold text-green-600">
                {stats.averageHours}h
              </span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('history')}
            className="w-full mt-6 btn-secondary flex items-center justify-center gap-2"
          >
            <History size={18} />
            View Full History
          </button>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 slide-up">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound size={18} className="text-gray-500" />
            <h3 className="text-base font-semibold text-gray-700">Change Password</h3>
          </div>
          <button
            onClick={() => { setShowChangePw(v => !v); setPwError(''); setPwSuccess(false) }}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium transition"
          >
            {showChangePw ? 'Cancel' : 'Update'}
          </button>
        </div>

        {pwSuccess && (
          <div className="mt-4 flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-lg p-3 text-sm">
            <CheckCircle size={16} />
            Password updated successfully!
          </div>
        )}

        {showChangePw && (
          <form onSubmit={handleChangePw} className="mt-4 space-y-3">
            {pwError && (
              <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded p-2">{pwError}</p>
            )}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Current Password</label>
              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  value={pwForm.current}
                  onChange={e => setPwForm(f => ({ ...f, current: e.target.value }))}
                  placeholder="Your current password"
                  className="input-field pr-12 text-sm"
                  required
                />
                <button type="button" onClick={() => setShowCurrent(v => !v)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600">
                  {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">New Password</label>
              <div className="relative">
                <input
                  type={showNext ? 'text' : 'password'}
                  value={pwForm.next}
                  onChange={e => setPwForm(f => ({ ...f, next: e.target.value }))}
                  placeholder="Min. 6 characters"
                  className="input-field pr-12 text-sm"
                  required
                />
                <button type="button" onClick={() => setShowNext(v => !v)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600">
                  {showNext ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Confirm New Password</label>
              <input
                type="password"
                value={pwForm.confirm}
                onChange={e => setPwForm(f => ({ ...f, confirm: e.target.value }))}
                placeholder="Repeat new password"
                className="input-field text-sm"
                required
              />
            </div>
            <button type="submit" className="btn-primary text-sm px-6 py-2 w-full font-semibold">
              Update Password
            </button>
          </form>
        )}
      </div>

      {/* Quick Info */}
      <div className="bg-white rounded-lg shadow-md p-6 slide-up">
        <h3 className="text-lg font-bold mb-4">How to Use</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex gap-4">
            <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center text-blue-600 font-bold flex-shrink-0">
              1
            </div>
            <div>
              <p className="font-semibold text-sm">Click Time In</p>
              <p className="text-xs text-gray-600 mt-1">
                Take a selfie and submit to log your arrival
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center text-blue-600 font-bold flex-shrink-0">
              2
            </div>
            <div>
              <p className="font-semibold text-sm">Work Your Shift</p>
              <p className="text-xs text-gray-600 mt-1">
                Proceed with your assigned tasks and responsibilities
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center text-blue-600 font-bold flex-shrink-0">
              3
            </div>
            <div>
              <p className="font-semibold text-sm">Click Time Out</p>
              <p className="text-xs text-gray-600 mt-1">
                Take another selfie to log your departure
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
