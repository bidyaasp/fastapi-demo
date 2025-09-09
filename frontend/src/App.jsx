import { Routes, Route, NavLink, Navigate } from "react-router-dom"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import Products from "./pages/Products.jsx"
import ProductDetail from "./pages/ProductDetail.jsx"
import ProductForm from "./pages/ProductForm.jsx"
import Users from "./pages/Users.jsx"
import UserDetail from "./pages/UserDetail.jsx"
import { useAuth } from "./state/AuthContext.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"
import AdminRoute from "./components/AdminRoute.jsx"
import Profile from "./pages/Profile.jsx"
import ChangePassword from "./pages/ChangePassword.jsx"

function Nav() {
  const { user, logout } = useAuth()
  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="container flex items-center justify-between py-3">
        {/* Left links */}
        <div className="flex gap-4 items-center">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-1 rounded-md ${
                isActive ? "bg-indigo-800" : "hover:bg-indigo-700"
              }`
            }
          >
            Home
          </NavLink>

          {user && (
            <>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md ${
                    isActive ? "bg-indigo-800" : "hover:bg-indigo-700"
                  }`
                }
              >
                Products
              </NavLink>

              {user.role?.toLowerCase() === "admin" && (
                <NavLink
                  to="/users"
                  className={({ isActive }) =>
                    `px-3 py-1 rounded-md ${
                      isActive ? "bg-indigo-800" : "hover:bg-indigo-700"
                    }`
                  }
                >
                  Users
                </NavLink>
              )}

              {/* 👤 Profile AFTER Users */}
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md ${
                    isActive ? "bg-indigo-800" : "hover:bg-indigo-700"
                  }`
                }
              >
                Profile
              </NavLink>
            </>
          )}
        </div>

        {/* Right links */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* Greeting */}
              <span className="hidden sm:inline text-sm">
                Hi, <span className="font-semibold">{user.name}</span>
              </span>

              <span className="px-3 py-1 rounded-full bg-white text-indigo-700 font-semibold text-xs uppercase">
                {user.role || "user"}
              </span>

              <button
                onClick={logout}
                className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md ${
                    isActive ? "bg-indigo-800" : "hover:bg-indigo-700"
                  }`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md ${
                    isActive ? "bg-indigo-800" : "hover:bg-indigo-700"
                  }`
                }
              >
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}



export default function App() {
  const { user } = useAuth()
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />

      {/* Main content */}
      <main className="container flex-1 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to={user.role === "admin" ? "/users" : "/products"} />
              ) : (
                <Login />
              )
            }
          />
          <Route
            path="/register"
            element={
              user ? (
                <Navigate to={user.role === "admin" ? "/users" : "/products"} />
              ) : (
                <Register />
              )
            }
          />

          <Route element={<ProtectedRoute />}>
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/change-password" element={<ChangePassword />} /> 
          </Route>

          <Route element={<AdminRoute />}>
            <Route
              path="/products/new"
              element={<ProductForm mode="create" />}
            />
            <Route
              path="/products/:id/edit"
              element={<ProductForm mode="edit" />}
            />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<UserDetail />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-gray-500 text-sm border-t">
        FastAPI + React (Vite)
      </footer>
    </div>
  )
}

function Home() {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Welcome</h2>
      <p className="text-gray-600">
        This frontend is wired for your FastAPI backend: authentication, users
        (admin), and products.
      </p>
      <ul className="list-disc list-inside text-gray-700 space-y-1">
        <li>Login / Register</li>
        <li>Browse products (auth required)</li>
        <li>CRUD products (admin)</li>
        <li>View all users and delete (admin)</li>
      </ul>
    </div>
  )
}
