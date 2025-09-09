import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("auth_user");
    return saved ? JSON.parse(saved) : null;
  });
  const navigate = useNavigate()

  // keep localStorage in sync
  useEffect(() => {
    if (user) {
      localStorage.setItem("auth_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("auth_user");
    }
  }, [user]);

  // set default axios header
  useEffect(() => {
    if (user?.token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
    } else {
      delete api.defaults.headers.common["Authorization"];
    }
  }, [user]);

  
  const login = async (username, password) => {
    const res = await api.post('/login', { username, password })
    const { access_token, token_type, role } = res.data

    // 🔹 Fetch profile using email
    const profileRes = await api.get(`/users/${username}`, {
      headers: { Authorization: `Bearer ${access_token}` }
    })

    // include email in user object
      const authUser = { 
        token: access_token, 
        tokenType: token_type, 
        role, 
        email: username,  // ✅ store email from login input
        name: profileRes.data.name
      }
    setUser(authUser)
    navigate('/products')
  }

  const register = async ({ name, email, password }) => {
    await api.post('/users/', { name, email, password })
    // auto-login after registration
    await login(email, password)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')   // ✅ clear localStorage
    navigate('/login')
  }

  // attach token for axios
  useEffect(() => {
    const interceptor = api.interceptors.request.use((config) => {
      if (user?.token) {
        config.headers['Authorization'] = `Bearer ${user.token}`
      }
      return config
    })
    return () => api.interceptors.request.eject(interceptor)
  }, [user])

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
