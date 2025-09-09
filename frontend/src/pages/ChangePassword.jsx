import { useState } from "react";
import api from "../utils/api.js";
import { useAuth } from "../state/AuthContext.jsx";

export default function ChangePassword() {
  const { logout } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match");
      return;
    }
    try {
      const res = await api.put("/users/change-password", {
        old_password: oldPassword,
        new_password: newPassword,
      });
      setMessage(res.data.message || "Password updated successfully");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");

      // Optional: log out user after password change
      logout();
    } catch (err) {
      setMessage(err?.response?.data?.detail || "Failed to update password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Change Password
        </h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Current Password"
            className="w-full rounded-lg border px-3 py-2"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="New Password"
            className="w-full rounded-lg border px-3 py-2"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            className="w-full rounded-lg border px-3 py-2"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Update Password
          </button>
        </form>
        {message && (
          <p className="mt-3 text-sm text-gray-700 text-center">{message}</p>
        )}
      </div>
    </div>
  );
}
