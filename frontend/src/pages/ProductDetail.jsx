import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../utils/api.js"
import { useAuth } from "../state/AuthContext.jsx"

export default function ProductDetail() {
  const { id } = useParams()
  const [prod, setProd] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { user } = useAuth()
  const isAdmin = (user?.role || "").toLowerCase() === "admin"

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await api.get(`/products/${id}`)
        setProd(res.data)
      } catch (err) {
        setError(err?.response?.data?.detail || "Failed to load product")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const onDelete = async () => {
    if (!confirm("Delete this product?")) return
    await api.delete(`/products/${id}`)
    navigate("/products")
  }

  if (loading) return <p className="text-gray-500">Loading…</p>
  if (error) return <p className="text-red-600">{error}</p>
  if (!prod) return <p className="text-gray-500">Not found</p>

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">{prod.name}</h2>

      {prod.description && (
        <p className="text-gray-600">{prod.description}</p>
      )}

      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-semibold">Price:</span> ₹{prod.price}
        </p>
        <p>
          <span className="font-semibold">Quantity:</span> {prod.quantity}
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        {isAdmin && (
          <button
            onClick={() => navigate(`/products/${id}/edit`)}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Edit
          </button>
        )}
        {isAdmin && (
          <button
            onClick={onDelete}
            className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
          >
            Delete
          </button>
        )}
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          Back
        </button>
      </div>
    </div>
  )
}
