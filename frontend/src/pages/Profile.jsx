import { useEffect, useState } from "react";
import api from "../utils/api.js";
import { useAuth } from "../state/AuthContext.jsx";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/users/${user.email}`);
        setProfile(res.data);
        setName(res.data.name);
        setEmail(res.data.email);
      } catch (err) {
        setError(err?.response?.data?.detail || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    if (user) load();
  }, [user]);

  const onSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await api.patch(`/users/${profile.id}`, { name, email });
      setProfile(res.data);
      alert("Profile updated!");
    } catch (err) {
      alert(err?.response?.data?.detail || "Update failed");
    }
  };

  if (loading)
    return <div className="flex items-center justify-center min-h-[60vh] text-gray-600">Loading…</div>;
  if (error)
    return <div className="flex items-center justify-center min-h-[60vh] text-red-600">{error}</div>;
  if (!profile)
    return <div className="flex items-center justify-center min-h-[60vh] text-gray-600">No profile found</div>;

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gray-50">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          My Profile
        </h2>
        <form onSubmit={onSaveProfile} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="pt-4">
            <button
              className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              type="submit"
            >
              Save Changes
            </button>
          </div>
        </form>

        {/* Change Password Link */}
        <div className="mt-6 text-center">
          <Link
            to="/change-password"
            className="text-indigo-600 font-medium hover:underline"
          >
            Change Password
          </Link>
        </div>
      </div>
    </div>
  );
}
