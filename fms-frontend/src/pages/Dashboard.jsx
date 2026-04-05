import { useState, useEffect } from 'react'
import { TrendingUp, Package, AlertTriangle, Users, DollarSign, ShoppingBag } from 'lucide-react'
import Layout from '../components/Layout'
import { dashboardService, salesService } from '../services'

export default function Dashboard() {
  const [summary,     setSummary]     = useState(null)
  const [recentSales, setRecentSales] = useState([])
  const [loading,     setLoading]     = useState(true)

  useEffect(() => {
    Promise.all([dashboardService.getSummary(), salesService.getAll()])
      .then(([sumRes, salesRes]) => {
        setSummary(sumRes.data.data)
        setRecentSales((salesRes.data.data || []).slice(0, 8))
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const fmt = (v) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(v || 0)

  const stats = [
    { label: "Today's Sales",    value: fmt(summary?.todaySales),    icon: DollarSign,     color: 'bg-green-100 text-green-700' },
    { label: 'Monthly Sales',    value: fmt(summary?.monthlySales),  icon: TrendingUp,     color: 'bg-earth-100 text-earth-700' },
    { label: 'Active Products',  value: summary?.totalActiveProducts ?? 0, icon: Package,  color: 'bg-green-100 text-green-700' },
    { label: 'Low Stock Alerts', value: summary?.lowStockAlerts ?? 0,      icon: AlertTriangle, color: 'bg-orange-50 text-orange-500' },
    { label: 'Total Users',      value: summary?.totalUsers ?? 0,          icon: Users,    color: 'bg-green-100 text-green-700' },
  ]

  if (loading) return (
    <Layout title="Dashboard">
      <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
        <div className="w-6 h-6 border-[3px] border-gray-200 border-t-green-600 rounded-full animate-spin" />
        Loading...
      </div>
    </Layout>
  )

  return (
    <Layout title="Dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-7">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 leading-tight">{value}</p>
              <p className="text-xs text-gray-400 uppercase tracking-wide mt-0.5">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Sales Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
          <h2 className="font-display text-lg font-semibold text-gray-900">Recent Sales</h2>
          <span className="text-xs text-gray-400">{recentSales.length} transactions</span>
        </div>

        {recentSales.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <ShoppingBag size={40} className="mx-auto mb-3 text-gray-200" />
            <p className="font-medium text-gray-600">No sales yet</p>
            <p className="text-sm mt-1">Record your first sale to see it here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-green-50 border-b-2 border-green-100">
                  {['Product', 'Qty', 'Unit Price', 'Total', 'Date', 'Sold By'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentSales.map((s) => (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-green-50/40 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-gray-900">{s.product?.name}</td>
                    <td className="px-5 py-3.5 text-gray-600">{s.quantitySold} {s.product?.unit}</td>
                    <td className="px-5 py-3.5 text-gray-600">{fmt(s.unitPrice)}</td>
                    <td className="px-5 py-3.5 font-bold text-green-700">{fmt(s.totalAmount)}</td>
                    <td className="px-5 py-3.5 text-gray-500 text-sm">
                      {new Date(s.saleDate).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">{s.user?.username}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}