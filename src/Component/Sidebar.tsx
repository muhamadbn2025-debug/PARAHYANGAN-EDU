// components/Sidebar.tsx
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation(); // untuk cek halaman aktif

  const menus = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "My Courses", path: "/my-courses" },
    { label: "Daftar User", path: "/users" },
    { label: "Progress", path: "/progress" },
    { label: "Settings", path: "/settings" },
  ];

  return (
    <div className="w-64 bg-white min-h-screen p-6 shadow-lg min-h-screen hidden md:block">
      <ul className="space-y-2 text-gray-600">
        {menus.map((menu) => (
          <li
            key={menu.path}
            onClick={() => navigate(menu.path)}
            // conditional active 
            className={`px-3 py-2 rounded-lg cursor-pointer transition ${
              location.pathname === menu.path
                ? "bg-teal-50 text-teal-500 font-semibold" // aktif
                : "hover:text-teal-500 hover:bg-gray-50"   // tidak aktif
            }`}
          >
            {menu.label}
          </li>
        ))}
      </ul>
    </div>
  );
}