import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/api.js'
import { useAuth } from '../state/AuthContext.jsx'

export default function Products() {
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [skip, setSkip] = useState(0)
  const [limit, setLimit] = useState(10)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState("")

  const { user } = useAuth()
  const navigate = useNavigate()
  const isAdmin = (user?.role || '').toLowerCase() === 'admin'

  const load = async (s = skip, l = limit, q = search) => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(`/products/?skip=${s}&limit=${l}&search=${q}`)
      setItems(res.data.data || [])
      setTotal(res.data.total || 0)
      setSkip(res.data.skip || 0)
      setLimit(res.data.limit || l)
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    load(0, limit, search)
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <form onSubmit={handleSearch} className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
          />
        </form>
        {isAdmin && (
          <button
            className="ml-4 px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 shadow"
            onClick={() => navigate('/products/new')}
          >
            + Add Product
          </button>
        )}
      </div>

      {/* Loading / Error */}
      {loading && <p>Loading…</p>}
      {error && items.length === 0 && (
        <p className="text-red-600">{error}</p>
      )}

      {/* Product grid */}
      {!loading && items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(p => (
            <div
              key={p.id}
              className="border rounded-xl p-4 shadow-sm hover:shadow-lg transition bg-white"
            >
              <h3 className="font-semibold text-lg mb-2">{p.name}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{p.description}</p>
              <p className="text-indigo-600 font-bold">₹{p.price}</p>
              <p className="text-sm text-gray-500">Qty: {p.quantity}</p>
              <div className="flex gap-2 mt-4">
                <Link
                  className="flex-1 text-center px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                  to={`/products/${p.id}`}
                >
                  View
                </Link>
                {isAdmin && (
                  <button
                    className="flex-1 text-center px-3 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                    onClick={() => navigate(`/products/${p.id}/edit`)}
                  >
                    Edit
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
          disabled={skip <= 0}
          onClick={() => load(Math.max(0, skip - limit), limit, search)}
        >
          Prev
        </button>
        <span className="text-gray-600 text-sm">
          {skip + 1} – {Math.min(skip + limit, total)} of {total}
        </span>
        <button
          className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
          disabled={skip + limit >= total}
          onClick={() => load(skip + limit, limit, search)}
        >
          Next
        </button>
      </div>
    </div>
  )
}
