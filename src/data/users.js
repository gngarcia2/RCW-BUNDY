const USERS_KEY = 'rcw_users'

// Default users — seeded into localStorage on first load.
// Roles:
//   'admin'  → lands on Admin Dashboard only
//   'staff'  → lands on regular Dashboard (time in/out) + can open Admin Panel
//   'intern' → lands on regular Dashboard (time in/out) only
export const DEFAULT_USERS = [
  {
    id: 'admin-001',
    email: 'upri.rcw@up.edu.ph',
    password: 'rcwadmin2024',
    fullName: 'RCW System Admin',
    role: 'admin',
    isAdmin: true,
    isActive: true,
    department: 'Research and Creative Work'
  },
  {
    id: 'staff-001',
    email: 'gngarcia2@up.edu.ph',
    password: 'rcw2024',
    fullName: 'Gereka Marie N Garcia',
    role: 'staff',
    isAdmin: true,
    isActive: true,
    department: 'Research and Creative Work'
  }
]

export function getUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY)
    if (stored) return JSON.parse(stored)
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS))
    return DEFAULT_USERS
  } catch {
    return DEFAULT_USERS
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function findUserByEmail(email) {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase().trim())
}

export function updateUserPassword(userId, newPassword) {
  const users = getUsers()
  const idx = users.findIndex(u => u.id === userId)
  if (idx === -1) return false
  users[idx].password = newPassword
  saveUsers(users)
  return true
}

export function toggleUserActive(userId) {
  const users = getUsers()
  const idx = users.findIndex(u => u.id === userId)
  if (idx === -1) return false
  users[idx].isActive = !users[idx].isActive
  saveUsers(users)
  return users[idx].isActive
}

export function addUser(newUser) {
  const users = getUsers()
  users.push(newUser)
  saveUsers(users)
}

export function removeUser(userId) {
  saveUsers(getUsers().filter(u => u.id !== userId))
}
