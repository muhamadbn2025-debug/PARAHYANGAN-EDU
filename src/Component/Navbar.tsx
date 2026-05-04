// components/Navbar.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const handleClickOutside = () => setOpenMenu(false);
    if (openMenu) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openMenu]);

  return (
    <div className="bg-teal-500 text-white px-8 py-4 flex justify-between items-center shadow">
      {/* Logo */}
      <div className="flex items-center gap-2">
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

      {/* Avatar dropdown */}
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
            <button onClick={() => navigate("/dashboard")}
              className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
              Dashboard
            </button>
            <button onClick={() => navigate("/users")}
              className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
              Daftar User
            </button>
            <button onClick={() => navigate("/my-courses")}
              className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
              My Courses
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
  );
}