import React, { useState } from 'react'

export default function SignupModal({ open, onClose, onSignup, openLogin }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('customer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!open) return null

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const payload = {
        firstName: firstName,
        lastName: lastName,
        username: username,
        password: password,
        role: role === 'dealer' ? 1 : 0
      }

      const res = await fetch(`/api/User`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(data?.message || res.statusText || 'Signup failed')
        setLoading(false)
        return
      }

      const userObj = {
        id: data.id ?? data.Id ?? data.userId ?? data.UserId,
        username: data.username ?? data.Username ?? username,
        firstName: data.firstName ?? data.FirstName ?? firstName,
        lastName: data.lastName ?? data.LastName ?? lastName,
        role: data.role ?? data.Role,
        profileId: data.profileId ?? data.ProfileId
      }

      onSignup(userObj)
      setLoading(false)
      onClose()
    } catch (ex) {
      setError(ex.message || 'Network error')
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black opacity-40" onClick={onClose} />
      <div className="bg-white rounded-lg shadow-lg z-50 w-full max-w-md mx-4">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Create account</h2>
          {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
          <form onSubmit={submit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <input placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} className="border rounded-md p-2" required />
              <input placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} className="border rounded-md p-2" required />
            </div>
            <div>
              <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="mt-1 block w-full border rounded-md p-2" required />
            </div>
            <div>
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full border rounded-md p-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Role</label>
              <select value={role} onChange={e => setRole(e.target.value)} className="mt-1 block w-full border rounded-md p-2">
                <option value="customer">Customer</option>
                <option value="dealer">Dealer</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <button type="submit" disabled={loading} className="bg-green-600 text-white px-4 py-2 rounded-md">{loading ? 'Creating...' : 'Sign up'}</button>
              <div className="text-sm">
                <button type="button" onClick={() => { onClose(); openLogin() }} className="text-blue-600 underline">Already have an account?</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
