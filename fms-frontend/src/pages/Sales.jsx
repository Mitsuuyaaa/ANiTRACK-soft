import { useState, useEffect } from 'react'
import { ShoppingCart, CheckCircle, AlertCircle } from 'lucide-react'
import Layout from '../components/Layout'
import { salesService, productService, inventoryService } from '../services'

const inputCls = "w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all disabled:bg-gray-50 disabled:text-gray-400"

export default function Sales() {
  const [products,  setProducts]  = useState([])
  const [inventory, setInventory] = useState({})
  const [form,      setForm]      = useState({ productId: '', quantity: '', notes: '' })
  const [selected,  setSelected]  = useState(null)
  const [loading,   setLoading]   = useState(false)
  const [success,   setSuccess]   = useState(false)
  const [error,     setError]     = useState('')

  const loadData = async () => {
    const [pRes, iRes] = await Promise.all([
      productService.getAll(), inventoryService.getAll()
    ])
    setProducts(pRes.data.data || [])
    const map = {}
    ;(iRes.data.data || []).forEach(i => { map[i.product?.id] = i })
    setInventory(map)
  }

  useEffect(() => { loadData() }, [])

  const handleProductChange = (e) => {
    const id = e.target.value
    setForm({ ...form, productId: id, quantity: '' })
    setSelected(products.find(p => String(p.id) === id) || null)
    setError('')
  }

  const currentStock = selected ? Number(inventory[selected.id]?.quantity ?? 0) : 0
  const total = selected && form.quantity
    ? (parseFloat(form.quantity) * parseFloat(selected.price)).toFixed(2) : null
  const fmt = (v) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(v)

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      await salesService.recordSale({
        productId: parseInt(form.productId),
        quantity:  parseFloat(form.quantity),
        notes:     form.notes,
      })
      setSuccess(true)
      setForm({ productId: '', quantity: '', notes: '' })
      setSelected(null)
      await loadData()
      setTimeout(() => setSuccess(false), 4000)
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to record sale')
    } finally { setLoading(false) }
  }

  return (
    <Layout title="New Sale">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-gray-900">Record a Sale</h1>
        <p className="text-sm text-gray-400 mt-1">Enter sale details below</p>
      </div>

      <div className="max-w-lg">
        {success && (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 text-sm px-4 py-3 rounded-lg mb-5">
            <CheckCircle size={15} /> Sale recorded successfully!
          </div>
        )}
        {error && (
          <div className="flex items-center gap-2 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-5">
            <AlertCircle size={15} /> {error}
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Product select */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Product *</label>
              <select value={form.productId} onChange={handleProductChange} required className={inputCls}>
                <option value="">— Select a product —</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.unit}) — {fmt(p.price)}
                  </option>
                ))}
              </select>
            </div>

            {/* Stock info */}
            {selected && (
              <div className="bg-green-50 border border-green-100 rounded-lg px-4 py-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Available Stock</span>
                  <span className={`font-semibold ${currentStock <= 10 ? 'text-red-600' : 'text-green-700'}`}>
                    {currentStock} {selected.unit}
                  </span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-500">Unit Price</span>
                  <span className="font-semibold text-gray-900">{fmt(selected.price)}</span>
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity *</label>
              <input
                type="number" step="0.01" min="0.01"
                max={currentStock || undefined}
                placeholder="0"
                value={form.quantity}
                onChange={e => setForm({ ...form, quantity: e.target.value })}
                required disabled={!selected}
                className={inputCls}
              />
            </div>

            {/* Total */}
            {total && (
              <div className="bg-green-900 rounded-lg px-5 py-4 flex items-center justify-between">
                <span className="text-green-300 text-sm">Total Amount</span>
                <span className="font-display text-white text-2xl font-bold">{fmt(total)}</span>
              </div>
            )}

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes (optional)</label>
              <input placeholder="e.g. Walk-in customer, bulk order..."
                value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                className={inputCls} />
            </div>

            <button
              type="submit"
              disabled={loading || !selected || !form.quantity}
              className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-50 text-white font-medium py-3 rounded-lg transition-colors mt-2"
            >
              <ShoppingCart size={16} />
              {loading ? 'Recording...' : 'Record Sale'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  )
}