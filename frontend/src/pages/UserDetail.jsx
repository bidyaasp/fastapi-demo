import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../utils/api.js"

export default function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(`/users/${id}`)
      setUser(res.data)
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load user")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [id])

  const onDelete = async () => {
    if (!confirm("Delete this user?")) return
    await api.delete(`/users/${id}`)
    navigate("/users")
  }

  if (loading) return <p className="text-gray-500">Loading…</p>
  if (error) return <p className="text-red-600">{error}</p>
  if (!user) return <p className="text-gray-500">Not found</p>

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>

      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-semibold">Role:</span>{" "}
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              (user.role?.toLowerCase?.() || user.role) === "admin"
                ? "bg-red-100 text-red-700"
                : "bg-indigo-100 text-indigo-700"
            }`}
          >
            {user.role?.name || user.role || "user"}
          </span>
        </p>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          onClick={onDelete}
          className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
        >
          Delete
        </button>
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
