import React, { useState, useEffect } from 'react'
import { Clock, AlertCircle, CheckCircle, Loader } from 'lucide-react'
import { format } from 'date-fns'
import { submitAttendanceToSheets } from '../utils/api'

export default function AttendanceTracker({ user, onNavigate }) {
  const [step, setStep] = useState('type') // type, confirm, success
  const [attendanceType, setAttendanceType] = useState(null) // 'timeIn' or 'timeOut'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Check for duplicate time-in
  const checkDuplicateTimeIn = () => {
    try {
      const attendance = JSON.parse(localStorage.getItem('attendance') || '[]')
      const today = format(new Date(), 'yyyy-MM-dd')
      const todayRecord = attendance.find(
        a => a.date === today && a.internId === user.id && a.timeIn
      )
      return todayRecord !== undefined
    } catch {
      return false
    }
  }

  const startAttendance = type => {
    setError('')

    if (type === 'timeIn' && checkDuplicateTimeIn()) {
      setError('You have already timed in today. Please time out to end your shift.')
      return
    }

    setAttendanceType(type)
    setStep('confirm')
  }

  const submitAttendance = async () => {
    setLoading(true)
    setError('')

    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Get current time
      const now = new Date()
      const timeString = format(now, 'HH:mm:ss')
      const dateString = format(now, 'yyyy-MM-dd')

      // Load existing attendance
      let attendance = JSON.parse(localStorage.getItem('attendance') || '[]')

      // Find or create today's record
      let todayRecord = attendance.find(
        a => a.date === dateString && a.internId === user.id
      )

      if (!todayRecord) {
        todayRecord = {
          id: 'att-' + Math.random().toString(36).substr(2, 9),
          internId: user.id,
          internName: user.fullName,
          email: user.email,
          date: dateString,
          timeIn: null,
          timeOut: null,
          isLate: false,
          device: navigator.userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'
        }
        attendance.push(todayRecord)
      }

      if (attendanceType === 'timeIn') {
        todayRecord.timeIn = timeString
        const hour = now.getHours()
        const minute = now.getMinutes()
        if (hour >= 9 && minute > 0) {
          todayRecord.isLate = true
        }
      } else if (attendanceType === 'timeOut') {
        todayRecord.timeOut = timeString
      }

      // Save to localStorage
      localStorage.setItem('attendance', JSON.stringify(attendance))

      // Send to Google Sheets via Apps Script
      const syncResult = await submitAttendanceToSheets(todayRecord)
      if (!syncResult.success) {
        console.warn('Sheet sync failed:', syncResult.error)
      }

      setSuccess(`${attendanceType === 'timeIn' ? 'Time In' : 'Time Out'} recorded successfully!`)
      setStep('success')

      // Redirect after 2 seconds
      setTimeout(() => {
        onNavigate('dashboard')
      }, 2000)
    } catch (err) {
      setError('Failed to submit attendance. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    setStep('type')
    setAttendanceType(null)
    setError('')
  }

  if (step === 'type') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 slide-up">
          <h1 className="text-3xl font-bold mb-2">Attendance Check-in</h1>
          <p className="text-gray-600 mb-2">
            Current Time: {format(currentTime, 'HH:mm:ss')}
          </p>
          <p className="text-gray-600 mb-8">
            No camera or face capture is required. Your attendance is recorded securely by time only.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => startAttendance('timeIn')}
              className="group p-8 border-2 border-green-200 rounded-xl hover:border-green-600 hover:bg-green-50 transition text-left"
            >
              <div className="bg-green-100 rounded-lg p-4 w-16 h-16 flex items-center justify-center mb-4 group-hover:bg-green-200 transition">
                <Clock className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Time In</h3>
              <p className="text-gray-600 text-sm">
                Record your arrival time with one click.
              </p>
            </button>

            <button
              onClick={() => startAttendance('timeOut')}
              className="group p-8 border-2 border-blue-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition text-left"
            >
              <div className="bg-blue-100 rounded-lg p-4 w-16 h-16 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition">
                <Clock className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Time Out</h3>
              <p className="text-gray-600 text-sm">
                Record your departure time without camera access.
              </p>
            </button>
          </div>

          <button
            onClick={() => onNavigate('dashboard')}
            className="w-full mt-6 btn-secondary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  if (step === 'confirm') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 slide-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">
                Confirm {attendanceType === 'timeIn' ? 'Time In' : 'Time Out'}
              </h1>
              <p className="text-gray-600 mt-2">
                Confirm your attendance entry below.
              </p>
            </div>
            <div className="bg-gray-100 rounded-full p-4">
              <Clock className="text-blue-600" size={28} />
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Type</span>
                <span className="font-semibold">
                  {attendanceType === 'timeIn' ? 'Time In' : 'Time Out'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span className="font-semibold">{format(currentTime, 'EEEE, MMMM dd, yyyy')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time</span>
                <span className="font-semibold">{format(currentTime, 'HH:mm:ss')}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl border border-blue-100 p-4 mb-6">
            <p className="text-blue-700 text-sm">
              No photo or face data is captured or stored. This entry is time-only attendance.
            </p>
          </div>

          <button
            onClick={submitAttendance}
            disabled={loading}
            className="w-full btn-primary py-3 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 mb-3"
          >
            {loading ? (
              <>
                <Loader size={20} className="animate-spin" />
                Recording...
              </>
            ) : (
              <>Confirm Attendance</>
            )}
          </button>

          <button
            onClick={handleBack}
            disabled={loading}
            className="w-full btn-secondary disabled:opacity-50"
          >
            Back
          </button>
        </div>
      </div>
    )
  }

  // Step 4: Success
  if (step === 'success') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center slide-up">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="text-green-600" size={48} />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Success!</h1>
          <p className="text-xl text-green-600 mb-6">{success}</p>

          <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Intern:</span>
                <span className="font-semibold">{user.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span className="font-semibold">
                  {attendanceType === 'timeIn' ? 'Time In' : 'Time Out'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time:</span>
                <span className="font-semibold">{format(currentTime, 'HH:mm:ss')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-semibold">{format(currentTime, 'EEEE, MMMM dd, yyyy')}</span>
              </div>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-6">
            Redirecting to dashboard in a few seconds...
          </p>

          <button
            onClick={() => onNavigate('dashboard')}
            className="w-full btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }
}
