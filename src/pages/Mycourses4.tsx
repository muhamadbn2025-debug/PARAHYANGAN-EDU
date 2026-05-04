// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function MyCourses() {
//   const [courses, setCourses] = useState<any[]>([]);
//   const [search, setSearch] = useState("");
//   const [editId, setEditId] = useState<number | null>(null);
//   const [newProgress, setNewProgress] = useState<number>(0);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [allCourses, setAllCourses] = useState<any[]>([]);
//   const [searchModal, setSearchModal] = useState("");
//   const [openMenu, setOpenMenu] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [perPage] = useState(3);
//   const [totalCourses, setTotalCourses] = useState(0);

//   const token = localStorage.getItem("token");
//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchCourses(currentPage);
//   }, [currentPage]);

//   useEffect(() => {
//     const handleClickOutside = () => setOpenMenu(false);
//     if (openMenu) {
//       document.addEventListener("click", handleClickOutside);
//     }
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, [openMenu]);

//   const fetchAllCourses = async () => {
//     const res = await axios.get("http://127.0.0.1:8000/api/courses");
//     setAllCourses(res.data.data);
//   };

//   const fetchCourses = async (page = 1) => {
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `http://127.0.0.1:8000/api/my-courses?page=${page}&per_page=${perPage}`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setCourses(res.data.data.data);
//       setTotalPages(res.data.data.last_page);
//       setCurrentPage(res.data.data.current_page);
//       setTotalCourses(res.data.data.total);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     await axios.delete(`http://127.0.0.1:8000/api/my-courses/${id}`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     fetchCourses();
//   };

//   const handleUpdate = async (id: number) => {
//     await axios.put(
//       `http://127.0.0.1:8000/api/my-courses/${id}`,
//       { progress: newProgress },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     setEditId(null);
//     fetchCourses();
//   };

//   const handleBuy = async (courseId: number) => {
//     await axios.post(
//       "http://127.0.0.1:8000/api/buy-course",
//       { course_id: courseId },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     setShowModal(false);
//     fetchCourses();
//   };

//   const filtered = courses.filter((c) =>
//     c.title.toLowerCase().includes(search.toLowerCase())
//   );

//   const filteredModal = allCourses.filter((c) =>
//     c.title.toLowerCase().includes(searchModal.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-gray-100">

//       {/* HEADER */}
//       <div className="bg-teal-500 text-white px-8 py-4 flex justify-between items-center shadow">
//         <div className="flex items-center gap-2">

//           {/* LOGO */}
//           <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
//             <rect width="36" height="36" rx="10" fill="white" fillOpacity="0.2" />
//             <path d="M18 6L8 12V24L18 30L28 24V12L18 6Z" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="1.5" />
//             <path d="M18 10L11 14.5V23.5L18 28L25 23.5V14.5L18 10Z" fill="white" />
//             <text x="18" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0D9488">PE</text>
//           </svg>
//           <div>
//             <h1 className="text-lg font-bold leading-tight">Parahyangan</h1>
//             <p className="text-xs text-teal-100 leading-tight">Edu Platform</p>
//           </div>
//         </div>

//         {/*  Dropdown avatar */}
//         <div className="relative">
//           <div
//             onClick={(e) => {
//               e.stopPropagation();
//               setOpenMenu(!openMenu)
//             }}
//             className="flex items-center gap-3 cursor-pointer"
//           >
//             <img
//               src={`https://ui-avatars.com/api/?name=${user?.name || "User"}&background=0D9488&color=fff`}
//               className="w-9 h-9 rounded-full"
//             />
//             <span className="text-sm font-medium">{user?.name || "User"}</span>
//           </div>
//           {openMenu && (
//             <div onClick={(e) => e.stopPropagation()}
//               className="absolute right-0 mt-3 w-48 bg-white text-black rounded-xl shadow-lg p-2 z-50">
//               <p className="px-3 py-2 text-xs text-gray-400 border-b mb-1">
//                 {user?.name || "User"}
//               </p>

//               <button
//                 onClick={() => navigate("/dashboard")}
//                 className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//                 Dashboard
//               </button>
//               <button
//                 onClick={() => navigate("/users")}
//                 className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//                 Daftar User
//               </button>
//               <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//                 Overview
//               </button>
//               <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-teal-500 font-semibold cursor-pointer">
//                 My Courses
//               </button>
//               <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//                 Progress
//               </button>
//               <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//                 Settings
//               </button>
//               <hr className="my-1" />
//               <button
//                 onClick={() => {
//                   localStorage.removeItem("token");
//                   localStorage.removeItem("user");
//                   window.location.href = "/";
//                 }}
//                 className="w-full text-left px-3 py-2 hover:bg-red-100 text-red-500 rounded"
//               >
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="flex">

//         {/* SIDEBAR */}
//         <div className="w-64 bg-white min-h-screen p-6 shadow-lg">
//           <ul className="space-y-4 text-gray-600">
//             <li
//               onClick={() => navigate("/dashboard")}
//               className="hover:text-teal-500 cursor-pointer">Dashboard</li>
//             <li className="hover:text-teal-500 cursor-pointer">Overview</li>
//             <li className="text-teal-500 cursor-pointer">My Courses</li>
//             <li className="hover:text-teal-500 cursor-pointer">Progress</li>
//             <li className="hover:text-teal-500 cursor-pointer">Settings</li>
//           </ul>
//           <div className="mt-10 p-4 bg-teal-50 rounded-xl">
//             <p className="text-teal-600 font-semibold text-sm mb-1">📚 Total Courses</p>
//             <p className="text-2xl font-bold text-teal-500">{totalCourses}</p>
//             <p className="text-xs text-gray-400 mt-1">courses enrolled</p>
//           </div>

//         </div>

//         {/* MAIN */}
//         <div className="flex-1 p-8">
//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h1 className="text-2xl font-bold">My Courses</h1>
//               <p className="text-gray-500 text-sm">Continue your learning 🚀</p>
//             </div>
//             {/* Search + button Add Course */}
//             <div className="flex gap-3">
//               <input
//                 placeholder="Search course..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="px-4 py-2 rounded-lg bg-gray-200 outline-none focus:bg-white shadow-sm"
//               />
//               <button
//                 onClick={() => { setShowModal(true); fetchAllCourses(); }}
//                 className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 cursor-pointer whitespace-nowrap"
//               >
//                 + Add Course
//               </button>
//             </div>
//           </div>

//           {loading ? (
//             <div className="grid md:grid-cols-3 gap-6">
//               {[1, 2, 3, 4, 5, 6].map((_, i) => (
//                 <div key={i} className="bg-white p-4 rounded-xl animate-pulse">
//                   <div className="h-40 bg-gray-200 rounded mb-3"></div>
//                   <div className="h-4 bg-gray-200 w-2/3 mb-2 rounded"></div>
//                   <div className="h-3 bg-gray-200 w-1/2 rounded"></div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="grid md:grid-cols-3 gap-6">
//               {filtered.map((c) => (
//                 <div key={c.id} className="bg-white rounded-2xl shadow hover:shadow-xl transform hover:scale-105 transition duration-300 overflow-hidden">
//                   <img src={c.image} className="w-full h-40 object-cover" />
//                   <div className="p-4">
//                     {editId === c.id ? (
//                       <>
//                         <input
//                           type="number"
//                           min={0}
//                           max={100}
//                           value={newProgress === 0 ? "" : newProgress}
//                           onChange={(e) => {
//                             const val = e.target.value;
//                             setNewProgress(val === "" ? 0 : Number(val));
//                           }}
//                           className="w-full p-2 border rounded mb-2"
//                           placeholder="0 - 100"
//                         />
//                         <div className="flex gap-2">
//                           <button onClick={() => handleUpdate(c.id)} className="flex-1 bg-green-500 hover:bg-green-600 text-white py-1 rounded cursor-pointer">Save</button>
//                           <button onClick={() => setEditId(null)} className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-1 rounded cursor-pointer">Cancel</button>
//                         </div>
//                       </>
//                     ) : (
//                       <>
//                         <h2 className="font-semibold mb-1">{c.title}</h2>
//                         <p className="text-gray-400 text-xs mb-3">Free Classes</p>

//                         {/* PROGRESS BAR */}
//                         <div className="mb-3">
//                           <div className="w-full bg-gray-200 h-2 rounded">
//                             <div className="bg-teal-500 h-2 rounded" style={{ width: `${c.pivot?.progress ?? 0}%` }}></div>
//                           </div>

//                           {/* KETERANGAN */}
//                           <p className={`text-xs mb-3 font-medium ${c.pivot?.progress === 100
//                             ? 'text-green-500'
//                             : c.pivot?.progress >= 50
//                               ? 'text-yellow-500'
//                               : 'text-gray-400'
//                             }`}
//                           >
//                             {c.pivot?.progress === 100
//                               ? '✅ Completed!'
//                               : c.pivot?.progress >= 50
//                                 ? `🔥 ${c.pivot?.progress}% - Keep going!`
//                                 : `📚 ${c.pivot?.progress ?? 0}% - Just started`
//                             }
//                           </p>
//                         </div>
//                         <div className="flex gap-2">
//                           <button onClick={() => { setEditId(c.id); setNewProgress(c.pivot?.progress ?? 0); }} className="flex-1 bg-blue-500 hover:bg-blue-700 text-white py-1 rounded text-sm cursor-pointer">Edit Progress</button>
//                           <button onClick={() => handleDelete(c.id)} className="flex-1 bg-red-500 hover:bg-red-700 text-white py-1 rounded text-sm cursor-pointer">Delete</button>
//                         </div>
//                       </>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <div onClick={() => setShowModal(false)} className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//           <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-3xl rounded-2xl p-6">
//             <h2 className="text-lg font-bold mb-4">Add Course</h2>
//             <input
//               placeholder="Search course..."
//               value={searchModal}
//               onChange={(e) => setSearchModal(e.target.value)}
//               className="w-full mb-4 px-4 py-2 rounded-lg bg-gray-200 outline-none focus:bg-white shadow-sm"
//             />
//             <div className="grid md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
//               {filteredModal.map((c) => (
//                 <div key={c.id} className="border p-3 rounded flex gap-2">
//                   <img src={c.image} className="w-20 h-16 object-cover" />
//                   <div>
//                     <h3>{c.title}</h3>
//                     <button
//                       onClick={() => handleBuy(c.id)}
//                       className="bg-teal-500 hover:bg-teal-700 text-white px-2 py-1 mt-2 text-xs rounded cursor-pointer"
//                     >
//                       + Add
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Pagination */}
//       {!loading && (
//         <div className="flex justify-center items-center gap-2 mt-8">
//           <button
//             onClick={() => setCurrentPage(1)}
//             disabled={currentPage === 1}
//             className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50 hover:bg-gray-100 text-sm"
//           >
//             «
//           </button>

//           <button
//             onClick={() => setCurrentPage(currentPage - 1)}
//             disabled={currentPage === 1}
//             className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50 hover:bg-gray-100 text-sm cursor-pointer"
//           >
//             ‹
//           </button>

//           {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//             <button
//               key={page}
//               onClick={() => setCurrentPage(page)}
//               className={`px-3 py-1 rounded text-sm border ${currentPage === page
//                 ? "bg-teal-500 hover:bg-teal-600 text-white border-teal-500 cursor-pointer"
//                 : "border-gray-300 hover:bg-gray-100 cursor-pointer"
//                 }`}
//             >
//               {page}
//             </button>
//           ))}

//           <button
//             onClick={() => setCurrentPage(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50 hover:bg-gray-100 text-sm cursor-pointer"
//           >
//             ›
//           </button>

//           <button
//             onClick={() => setCurrentPage(totalPages)}
//             disabled={currentPage === totalPages}
//             className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50 hover:bg-gray-100 text-sm"
//           >
//             »
//           </button>
//         </div>
//       )}

//     </div>
//   );
// }