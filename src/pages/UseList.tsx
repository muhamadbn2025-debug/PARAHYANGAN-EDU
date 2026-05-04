import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../Component/Navbar";
import Sidebar from "../Component/Sidebar";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUsers(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8">

          <h1 className="text-2xl font-bold mb-6">Daftar User</h1>

          {/* Skeleton loading — konsisten dengan MyCourses */}
          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((_, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl animate-pulse">
                  <div className="w-14 h-14 rounded-full bg-gray-200 mb-3"></div>
                  <div className="h-4 bg-gray-200 w-2/3 mb-2 rounded"></div>
                  <div className="h-3 bg-gray-200 w-1/2 mb-4 rounded"></div>
                  <div className="h-8 bg-gray-200 rounded-xl"></div>
                </div>
              ))}
            </div>
          ) : users.length === 0 ? (
            <p className="text-gray-400 text-center mt-20">Tidak ada user ditemukan.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {users.map((user) => (
                <div key={user.id} className="bg-white rounded-2xl shadow hover:shadow-xl transform hover:scale-105 transition duration-300 p-5">

                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 text-xl font-bold mb-3">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <h2 className="font-semibold">{user.name}</h2>
                  <p className="text-gray-400 text-sm mb-4">{user.email}</p>

                  <button
                    onClick={() => navigate(`/users/${user.id}`)}
                    className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-xl text-sm transition cursor-pointer"
                  >
                    Lihat Detail
                  </button>

                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}