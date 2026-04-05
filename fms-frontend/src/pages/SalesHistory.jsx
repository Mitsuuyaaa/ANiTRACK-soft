import { useState, useEffect } from 'react'
import { Search, History } from 'lucide-react'
import Layout from '../components/Layout'
import { salesService } from '../services'

export default function SalesHistory() {
  const [sales,    setSales]    = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [search,   setSearch]   = useState('')

  useEffect(() => {
    salesService.getAll()
      .then(r => { const d = r.data.data || []; setSales(d); setFiltered(d) })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const q = search.toLowerCase()
    setFiltered(sales.filter(s =>
      s.product?.name?.toLowerCase().includes(q) ||
      s.user?.username?.toLowerCase().includes(q) ||
      s.notes?.toLowerCase().includes(q)
    ))
  }, [search, sales])

  const fmt = (v) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(v)

  const totalRevenue = filtered.reduce((sum, s) => sum + (s.totalAmount || 0), 0)

  return (
    <Layout title="Sales History">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Sales History</h1>
          <p className="text-sm text-gray-400 mt-1">All recorded transactions</p>
        </div>
        <div className="bg-green-900 text-white px-5 py-2.5 rounded-lg text-right">
          <p className="text-green-400 text-xs uppercase tracking-wider">Total Revenue</p>
          <p className="font-display text-xl font-bold mt-0.5">{fmt(totalRevenue)}</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
          <input placeholder="Search by product or user..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all" />
        </div>
        <span className="text-sm text-gray-400">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
          <div className="w-6 h-6 border-[3px] border-gray-200 border-t-green-600 rounded-full animate-spin" />
          Loading...
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <History size={40} className="mx-auto mb-3 text-gray-200" />
          <p className="font-medium text-gray-600">No sales records</p>
          <p className="text-sm mt-1">Sales will appear here once recorded.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-green-50 border-b-2 border-green-100">
                  {['#', 'Product', 'Qty Sold', 'Unit Price', 'Total', 'Sold By', 'Date & Time', 'Notes'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-green-50/40 transition-colors last:border-0">
                    <td className="px-5 py-3.5 text-gray-300 text-sm">{i + 1}</td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-gray-900">{s.product?.name}</p>
                      <p className="text-xs text-gray-400">{s.product?.category}</p>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">{s.quantitySold} {s.product?.unit}</td>
                    <td className="px-5 py-3.5 text-gray-600">{fmt(s.unitPrice)}</td>
                    <td className="px-5 py-3.5 font-bold text-green-700">{fmt(s.totalAmount)}</td>
                    <td className="px-5 py-3.5 text-gray-600">{s.user?.username}</td>
                    <td className="px-5 py-3.5 text-gray-500 text-sm whitespace-nowrap">
                      {new Date(s.saleDate).toLocaleString('en-PH', {
                        month: 'short', day: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </td>
                    <td className="px-5 py-3.5 text-gray-400 text-sm">{s.notes || '—'}</td>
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