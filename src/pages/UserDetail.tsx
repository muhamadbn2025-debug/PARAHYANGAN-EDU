import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        if (err.response?.status === 404) {
          setNotFound(true);
        }
      });
  }, [id]);

  // loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse space-y-4 w-80">
          <div className="h-24 w-24 bg-gray-200 rounded-full mx-auto"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto"></div>
        </div>
      </div>
    );
  }

  // user tidak ditemukan
  if (notFound || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">User tidak ditemukan.</p>
        <button
          onClick={() => navigate("/users")}
          className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600"
        >
          Kembali ke List User
        </button>
      </div>
    );
  }

  // tampilan utama
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-md p-8">

        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 text-3xl font-bold mb-3">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-xl font-semibold text-gray-800">{user.name}</h1>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>

        {/* Info detail */}
        <div className="divide-y divide-gray-100">
          <div className="flex justify-between py-3 text-sm">
            <span className="text-gray-400">User ID</span>
            <span className="text-gray-700 font-medium">#{user.id}</span>
          </div>
          <div className="flex justify-between py-3 text-sm">
            <span className="text-gray-400">Email</span>
            <span className="text-gray-700 font-medium">{user.email}</span>
          </div>
          <div className="flex justify-between py-3 text-sm">
            <span className="text-gray-400">Bergabung</span>
            <span className="text-gray-700 font-medium">
              {new Date(user.created_at).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Tombol kembali */}
        <button
          onClick={() => navigate("/users")}
          className="mt-6 w-full bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-xl transition duration-200"
        >
          Kembali ke List User
        </button>

      </div>
    </div>
  );
}