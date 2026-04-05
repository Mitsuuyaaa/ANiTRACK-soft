import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, ShoppingCart,
  History, Warehouse, Users, LogOut, Leaf
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/products',  icon: Package,         label: 'Products' },
  { to: '/sales',     icon: ShoppingCart,    label: 'New Sale' },
  { to: '/history',   icon: History,         label: 'Sales History' },
  { to: '/inventory', icon: Warehouse,       label: 'Inventory' },
  { to: '/users',     icon: Users,           label: 'Users' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }
  const initials = user?.username?.slice(0, 2).toUpperCase() || 'U'

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-green-900 flex flex-col z-50">
      {/* Logo */}
      <div className="px-6 py-7 border-b border-green-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-green-700 rounded-lg flex items-center justify-center flex-shrink-0">
            <Leaf size={18} className="text-white" />
          </div>
          <div>
            <div className="font-display text-white font-bold text-xl leading-tight">FMS</div>
            <div className="text-green-400 text-xs tracking-widest uppercase mt-0.5">Market Tracker</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto">
        <p className="text-green-500 text-xs font-semibold tracking-widest uppercase px-3 pb-2 pt-1">
          Navigation
        </p>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-green-700 text-white font-medium'
                  : 'text-green-300 hover:bg-green-800 hover:text-white'
              }`
            }
          >
            <Icon size={17} className="flex-shrink-0 opacity-80" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-green-800">
        <div className="flex items-center gap-2.5 bg-green-800 rounded-lg px-3 py-2.5">
          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.username}</p>
            <p className="text-green-400 text-xs capitalize">
              {user?.role?.replace('_', ' ').toLowerCase()}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-green-400 hover:text-red-400 transition-colors p-1 rounded"
            title="Logout"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  )
}