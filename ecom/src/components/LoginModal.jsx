import React, { useState } from 'react'

export default function LoginModal({ open, onClose, onLogin, openSignup }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!open) return null

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const payload = { username: username, password: password }
      const res = await fetch(`/api/User/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(data?.message || res.statusText || 'Login failed')
        setLoading(false)
        return
      }

      const userObj = {
        id: data.userId ?? data.UserId,
        username: data.username ?? data.Username,
        role: data.role ?? data.Role,
        profileId: data.profileId ?? data.ProfileId
      }
      // console.log('Logged in user:', userObj)
      onLogin(userObj)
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
          <h2 className="text-xl font-semibold mb-4">Login</h2>
          {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <input value={username} onChange={e => setUsername(e.target.value)} className="mt-1 block w-full border rounded-md p-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full border rounded-md p-2" required />
            </div>

            <div className="flex items-center justify-between">
              <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded-md">
                {loading ? 'Signing in...' : 'Login'}
              </button>
              <div className="text-sm">
                <button type="button" onClick={() => { onClose(); openSignup() }} className="text-blue-600 underline">Create account</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
