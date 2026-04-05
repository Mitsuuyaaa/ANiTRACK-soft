import { useState, useEffect } from 'react'
import { Users as UsersIcon, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'
import Layout from '../components/Layout'
import { userService } from '../services'
import { useAuth } from '../context/AuthContext'

export default function Users() {
  const [users,   setUsers]   = useState([])
  const [loading, setLoading] = useState(true)
  const { user: me } = useAuth()

  const load = async () => {
    try {
      const res = await userService.getAll()
      setUsers(res.data.data || [])
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const handleToggle = async (id) => {
    try { await userService.toggleStatus(id); load() }
    catch (e) { alert(e.response?.data?.message || 'Failed') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this user permanently?')) return
    try { await userService.delete(id); load() }
    catch (e) { alert(e.response?.data?.message || 'Failed') }
  }

  return (
    <Layout title="Users">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Users</h1>
          <p className="text-sm text-gray-400 mt-1">Manage system users</p>
        </div>
        <span className="bg-green-100 text-green-800 text-sm font-medium px-4 py-2 rounded-lg">
          {users.length} user{users.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
          <div className="w-6 h-6 border-[3px] border-gray-200 border-t-green-600 rounded-full animate-spin" />
          Loading...
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <UsersIcon size={40} className="mx-auto mb-3 text-gray-200" />
          <p className="font-medium text-gray-600">No users found</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-green-50 border-b-2 border-green-100">
                  {['#', 'Username', 'Email', 'Role', 'Status', 'Created', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u.id} className="border-b border-gray-50 hover:bg-green-50/40 transition-colors last:border-0">
                    <td className="px-5 py-3.5 text-gray-300 text-sm">{i + 1}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {u.username?.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-900">{u.username}</span>
                        {u.username === me?.username && (
                          <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">
                            You
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500 text-sm">{u.email}</td>
                    <td className="px-5 py-3.5">
                      <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full">
                        {u.role?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        u.enabled
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-50 text-red-600'
                      }`}>
                        {u.enabled ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-400 text-sm">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-5 py-3.5">
                      {u.username !== me?.username && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggle(u.id)}
                            title={u.enabled ? 'Disable user' : 'Enable user'}
                            className="p-1.5 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all"
                          >
                            {u.enabled
                              ? <ToggleRight size={18} className="text-green-600" />
                              : <ToggleLeft  size={18} className="text-gray-300" />
                            }
                          </button>
                          <button
                            onClick={() => handleDelete(u.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  )
}