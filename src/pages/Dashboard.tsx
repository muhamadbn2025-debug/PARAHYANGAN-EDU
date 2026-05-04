import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    const handleClickOutside = () => setOpenMenu(false);
    if (openMenu) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openMenu]);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/my-courses-all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(res.data, "response");
      setCourses(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const completed = Array.isArray(courses)
    ? courses.filter(c => c.pivot?.progress === 100).length
    : 0;

  const avgProgress = Array.isArray(courses) && courses.length
    ? Math.round(courses.reduce((sum, c) => sum + (c.pivot?.progress ?? 0), 0) / courses.length)
    : 0;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
      <div className="bg-teal-500 text-white px-8 py-4 flex justify-between items-center shadow">
        <div className="flex items-center gap-2">

          {/* LOGO */}
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="white" fillOpacity="0.2" />
            <path d="M18 6L8 12V24L18 30L28 24V12L18 6Z" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="1.5" />
            <path d="M18 10L11 14.5V23.5L18 28L25 23.5V14.5L18 10Z" fill="white" />
            <text x="18" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0D9488">PE</text>
          </svg>
          <div>
            <h1 className="text-lg font-bold leading-tight">Parahyangan</h1>
            <p className="text-xs text-teal-100 leading-tight">Edu Platform</p>
          </div>
        </div>
        <div className="relative">
          <div
            onClick={(e) => { e.stopPropagation(); setOpenMenu(!openMenu); }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img
              src={`https://ui-avatars.com/api/?name=${user?.name || "User"}&background=0D9488&color=fff`}
              className="w-9 h-9 rounded-full"
            />
            <span className="text-sm font-medium">{user?.name || "User"}</span>
          </div>

          {openMenu && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 mt-3 w-48 bg-white text-black rounded-xl shadow-lg p-2 z-50"
            >
              <p className="px-3 py-2 text-xs text-gray-400 border-b mb-1">
                {user?.name || "User"}
              </p>
              <button
                onClick={() => navigate("/dashboard")}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-teal-500 font-semibold cursor-pointer"
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate("/users")}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
                Daftar User
              </button>
              <button
                onClick={() => navigate("/my-courses")}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
              >
                My Courses
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
                Progress
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
                Settings
              </button>
              <hr className="my-1" />
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  window.location.href = "/";
                }}
                className="w-full text-left px-3 py-2 hover:bg-red-100 text-red-500 rounded"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex">

        {/* SIDEBAR */}
        <div className="w-64 bg-white min-h-screen p-6 shadow-lg">
          <ul className="space-y-4 text-gray-600">
            <li className="text-teal-500 cursor-pointer">Dashboard</li>
            <li className="hover:text-teal-500 cursor-pointer" onClick={() => navigate("/my-courses")}>My Courses</li>
            <li className="hover:text-teal-500 cursor-pointer">Progress</li>
            <li className="hover:text-teal-500 cursor-pointer">Settings</li>
          </ul>

          {/* Info di sidebar */}
          <div className="mt-10 p-4 bg-teal-50 rounded-xl">
            <p className="text-teal-600 font-semibold text-sm mb-1">📚 Total Courses</p>
            <p className="text-2xl font-bold text-teal-500">{courses.length}</p>
            <p className="text-xs text-gray-400 mt-1">courses enrolled</p>
          </div>
        </div>

        {/* MAIN */}
        <div className="flex-1 p-8">

          {/* WELCOME */}
          <div className="bg-gradient-to-r from-teal-500 to-cyan-400 text-white rounded-2xl p-8 mb-6 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold mb-1">
                Welcome back, {user?.name || "User"}! 👋
              </h1>
              <p className="text-teal-100 text-sm">
                Continue your learning journey today
              </p>
              <button
                onClick={() => navigate("/my-courses")}
                className="mt-4 bg-white text-teal-600 px-4 py-2 rounded-lg font-semibold hover:bg-teal-50 transition cursor-pointer text-sm"
              >
                Continue Learning →
              </button>
            </div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              className="w-40 h-32 object-cover rounded-xl hidden md:block"
            />
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
              <p className="text-gray-400 text-sm mb-1">Total Courses</p>
              <p className="text-3xl font-bold text-teal-500">{courses.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
              <p className="text-gray-400 text-sm mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-500">{completed}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
              <p className="text-gray-400 text-sm mb-1">Avg Progress</p>
              <p className="text-3xl font-bold text-yellow-500">{avgProgress}%</p>
            </div>
          </div>

          {/* VIDEO + PROGRESS */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">

            {/* VIDEO */}
            <div className="bg-white rounded-2xl shadow p-5">
              <h2 className="font-bold mb-3">🎬 Featured Video</h2>
              <div className="rounded-xl overflow-hidden">
                <iframe
                  className="w-full h-48 rounded-xl"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Featured Course"
                  allowFullScreen
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">Introduction to Web Development</p>
            </div>

            {/* PROGRESS */}
            <div className="bg-white rounded-2xl shadow p-5">
              <h2 className="font-bold mb-3">📊 My Learning Progress</h2>
              <div className="space-y-4 max-h-48 overflow-y-auto">
                {courses.length === 0 ? (
                  <p className="text-gray-400 text-sm">No courses yet. Add some!</p>
                ) : (
                  courses.map((c) => (
                    <div key={c.id}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{c.title}</span>
                        <span className={`text-xs font-semibold ${c.pivot?.progress === 100 ? 'text-green-500'
                          : c.pivot?.progress >= 50 ? 'text-yellow-500'
                            : 'text-gray-400'
                          }`}>
                          {c.pivot?.progress ?? 0}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 h-2 rounded">
                        <div
                          className="bg-teal-500 h-2 rounded transition-all"
                          style={{ width: `${c.pivot?.progress ?? 0}%` }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold mb-3">🕒 Recent Activity</h2>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                Logged in today
              </li>
              {courses.slice(0, 3).map((c) => (
                <li key={c.id} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal-400 rounded-full"></span>
                  Enrolled in <span className="font-medium ml-1">{c.title}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}