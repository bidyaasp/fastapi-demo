import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../utils/api.js"

export default function ProductForm({ mode }) {
  const isEdit = mode === "edit"
  const { id } = useParams()
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
  })
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isEdit && id) {
      api
        .get(`/products/${id}`)
        .then((res) => {
          const { name, description, price, quantity } = res.data || {}
          setForm({
            name: name || "",
            description: description || "",
            price: String(price || ""),
            quantity: String(quantity || ""),
          })
        })
        .catch((err) =>
          setError(err?.response?.data?.detail || "Failed to load product")
        )
    }
  }, [isEdit, id])

  const onChange = (e) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      }
      if (isEdit) await api.put(`/products/${id}`, payload)
      else await api.post("/products/", payload)
      navigate("/products")
    } catch (err) {
      setError(err?.response?.data?.detail || "Save failed")
    }
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-gray-800">
        {isEdit ? "Edit" : "New"} Product
      </h3>

      <form onSubmit={onSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
            name="name"
            value={form.name}
            onChange={onChange}
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
            name="description"
            value={form.description}
            onChange={onChange}
            rows={4}
            required
          />
        </div>

        {/* Price & Quantity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Price
            </label>
            <input
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
              name="price"
              type="number"
              step="0.01"
              value={form.price}
              onChange={onChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={onChange}
              required
            />
          </div>
        </div>

        {/* Error message */}
        {error && <p className="text-red-600">{error}</p>}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            type="submit"
          >
            Save
          </button>
          <button
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
            type="button"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
