import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../Component/Navbar";
import Sidebar from "../Component/Sidebar";
import StatCard from "../Component/StatCard";

export default function Dashboard() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>([]);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/my-courses-all", {
        headers: { Authorization: `Bearer ${token}` },
      });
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

      <Navbar />

      <div className="flex">

        <Sidebar />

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
          <div className="grid grid-cols-1 md-grid-cols-3 gap-6 mb-6">
            <StatCard label="Total Courses" value={courses.length} color="text-teal-500" />
            <StatCard label="Completed" value={completed} color="text-green-500" />
            <StatCard label="Avg Progress" value={`${avgProgress}%`} color="text-yellow-500" />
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
                        <span className={`text-xs font-semibold ${
                          c.pivot?.progress === 100 ? 'text-green-500'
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