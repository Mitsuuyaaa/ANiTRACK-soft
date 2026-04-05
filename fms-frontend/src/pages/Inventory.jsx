import { useState, useEffect } from 'react'
import { Warehouse, AlertTriangle, Plus, Minus } from 'lucide-react'
import Layout from '../components/Layout'
import Modal from '../components/Modal'
import { inventoryService } from '../services'

const inputCls = "w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"

export default function Inventory() {
  const [inventory, setInventory] = useState([])
  const [loading,   setLoading]   = useState(true)
  const [modal,     setModal]     = useState(false)
  const [selected,  setSelected]  = useState(null)
  const [form,      setForm]      = useState({ quantityChange: '', reorderLevel: '' })
  const [saving,    setSaving]    = useState(false)
  const [error,     setError]     = useState('')

  const load = async () => {
    try {
      const res = await inventoryService.getAll()
      setInventory(res.data.data || [])
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const openAdjust = (item) => {
    setSelected(item)
    setForm({ quantityChange: '', reorderLevel: item.reorderLevel || '' })
    setError('')
    setModal(true)
  }

  const handleAdjust = async () => {
    setError(''); setSaving(true)
    try {
      await inventoryService.adjust({
        productId:      selected.product.id,
        quantityChange: parseFloat(form.quantityChange),
        reorderLevel:   form.reorderLevel ? parseFloat(form.reorderLevel) : undefined,
      })
      setModal(false)
      load()
    } catch (e) {
      setError(e.response?.data?.message || 'Adjustment failed')
    } finally { setSaving(false) }
  }

  const lowStockCount = inventory.filter(i => Number(i.quantity) <= Number(i.reorderLevel)).length

  return (
    <Layout title="Inventory">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Inventory</h1>
          <p className="text-sm text-gray-400 mt-1">Track and manage stock levels</p>
        </div>
        {lowStockCount > 0 && (
          <div className="flex items-center gap-2 bg-orange-50 text-orange-500 text-sm font-medium px-4 py-2.5 rounded-lg border border-orange-100">
            <AlertTriangle size={15} />
            {lowStockCount} low stock alert{lowStockCount !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
          <div className="w-6 h-6 border-[3px] border-gray-200 border-t-green-600 rounded-full animate-spin" />
          Loading...
        </div>
      ) : inventory.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Warehouse size={40} className="mx-auto mb-3 text-gray-200" />
          <p className="font-medium text-gray-600">No inventory records</p>
          <p className="text-sm mt-1">Add products to see inventory here.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-green-50 border-b-2 border-green-100">
                  {['Product', 'Category', 'Current Stock', 'Reorder Level', 'Status', 'Last Restocked', 'Action'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => {
                  const isLow = Number(item.quantity) <= Number(item.reorderLevel)
                  return (
                    <tr key={item.id} className="border-b border-gray-50 hover:bg-green-50/40 transition-colors last:border-0">
                      <td className="px-5 py-3.5 font-medium text-gray-900">
                        {item.product?.name}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                          {item.product?.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`text-base font-bold ${isLow ? 'text-red-600' : 'text-green-700'}`}>
                          {item.quantity}
                        </span>
                        <span className="text-gray-400 text-sm ml-1">{item.product?.unit}</span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-500 text-sm">
                        {item.reorderLevel} {item.product?.unit}
                      </td>
                      <td className="px-5 py-3.5">
                        {isLow ? (
                          <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 text-xs font-medium px-2.5 py-1 rounded-full">
                            <AlertTriangle size={11} /> Low Stock
                          </span>
                        ) : (
                          <span className="bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full">
                            In Stock
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-gray-400 text-sm">
                        {item.lastRestocked
                          ? new Date(item.lastRestocked).toLocaleDateString()
                          : '—'}
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => openAdjust(item)}
                          className="bg-green-700 hover:bg-green-800 text-white text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors"
                        >
                          Adjust
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Adjust Modal */}
      {modal && selected && (
        <Modal
          title={`Adjust — ${selected.product?.name}`}
          onClose={() => setModal(false)}
          footer={
            <>
              <button onClick={() => setModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                Cancel
              </button>
              <button onClick={handleAdjust} disabled={saving}
                className="px-4 py-2 text-sm font-medium text-white bg-green-700 hover:bg-green-800 disabled:opacity-50 rounded-lg transition-colors">
                {saving ? 'Saving...' : 'Apply'}
              </button>
            </>
          }
        >
          {error && (
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">{error}</div>
          )}

          <div className="bg-green-50 border border-green-100 rounded-lg px-4 py-3 mb-4 text-sm">
            Current stock:&nbsp;
            <span className="font-bold text-green-700">
              {selected.quantity} {selected.product?.unit}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Quantity Change *
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setForm({
                    ...form,
                    quantityChange: form.quantityChange.toString().startsWith('-')
                      ? form.quantityChange.toString().slice(1)
                      : '-' + (form.quantityChange || '0')
                  })}
                  className="flex items-center justify-center w-11 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
                >
                  {form.quantityChange?.toString().startsWith('-')
                    ? <Minus size={16} className="text-gray-600" />
                    : <Plus  size={16} className="text-gray-600" />
                  }
                </button>
                <input
                  type="number" step="0.01"
                  placeholder="e.g. 50 to add, -10 to deduct"
                  value={form.quantityChange}
                  onChange={e => setForm({ ...form, quantityChange: e.target.value })}
                  className={inputCls}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1.5">
                Positive = restock &nbsp;|&nbsp; Negative = manual deduction
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Reorder Level (optional)
              </label>
              <input
                type="number" step="0.01" min="0"
                placeholder={`Current: ${selected.reorderLevel}`}
                value={form.reorderLevel}
                onChange={e => setForm({ ...form, reorderLevel: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  )
}