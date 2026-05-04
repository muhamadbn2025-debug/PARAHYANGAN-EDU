import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

interface CoursesProps {
  openLogin: () => void;
}

function Courses({ openLogin }: CoursesProps) {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleEnroll = async (courseName: string) => {
    const token = localStorage.getItem("token");
    if (!token) {
      openLogin();
      return;
    }
    await axios.post("http://127.0.0.1:8000/api/enroll", {
      user_id: 1,
      course_name: courseName,
    });
    alert("Berhasil enroll 🎉");
  };

  const categories = ["All", "Web Dev", "UI UX", "Mobile", "Data Science"];

  const courses = [
    { title: "Fullstack Web Development", desc: "Learn HTML, CSS, JS, Node.js", icon: "💻", category: "Web Dev", students: "2.4k", rating: "4.9", level: "Beginner", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97" },
    { title: "Advanced JavaScript", desc: "ES6, async, modern JS patterns", icon: "⚡", category: "Web Dev", students: "1.8k", rating: "4.8", level: "Intermediate", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c" },
    { title: "UI UX Design", desc: "Design modern interfaces with Figma", icon: "🎨", category: "UI UX", students: "3.1k", rating: "4.9", level: "Beginner", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085" },
    { title: "React Advanced", desc: "Hooks, Redux, performance", icon: "⚛️", category: "Web Dev", students: "1.5k", rating: "4.7", level: "Advanced", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee" },
    { title: "Flutter Mobile Dev", desc: "Build cross-platform mobile apps", icon: "📱", category: "Mobile", students: "1.2k", rating: "4.8", level: "Intermediate", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3" },
    { title: "Data Science with Python", desc: "ML, data analysis, visualization", icon: "📊", category: "Data Science", students: "2.8k", rating: "4.9", level: "Intermediate", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71" },
  ];

  const filtered = activeCategory === "All"
    ? courses
    : courses.filter(c => c.category === activeCategory);

  const levelColor: Record<string, string> = {
    Beginner: "text-green-500 bg-green-50",
    Intermediate: "text-yellow-500 bg-yellow-50",
    Advanced: "text-red-500 bg-red-50",
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 overflow-x-hidden">

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? "bg-white shadow-lg" : "bg-transparent"
      }`}>
        <div className="flex justify-between items-center px-20 py-4">
          <div className="flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="10" fill="#0D9488"/>
              <path d="M18 6L8 12V24L18 30L28 24V12L18 6Z" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="1.5"/>
              <path d="M18 10L11 14.5V23.5L18 28L25 23.5V14.5L18 10Z" fill="white"/>
              <text x="18" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0D9488">PE</text>
            </svg>
            <div>
              <h1 className="text-base font-bold text-teal-600 leading-tight">Parahyangan</h1>
              <p className="text-xs text-teal-400 leading-tight">Edu Platform</p>
            </div>
          </div>

          <ul className="flex gap-8">
            <li><Link to="/" className="hover:text-teal-600 font-medium transition">Home</Link></li>
            <li><Link to="/courses" className="text-teal-600 font-bold border-b-2 border-teal-600">Courses</Link></li>
            <li><Link to="/about" className="hover:text-teal-600 font-medium transition">About</Link></li>
          </ul>

          <button
            onClick={openLogin}
            className="bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-700 transition hover:scale-105 cursor-pointer shadow-md"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-[60vh] bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-400 flex items-center px-20 pt-24 pb-16">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-10">
          <div className={`max-w-xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
          }`}>
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full mb-4 inline-block">
              📚 200+ Courses Available
            </span>
            <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
              Explore Our
              <span className="text-yellow-300"> Professional</span> Courses
            </h1>
            <p className="text-teal-100 text-lg mb-6">
              Upgrade your skills with industry-focused courses taught by real professionals.
            </p>
            <div className="flex gap-4">
              <button
                onClick={openLogin}
                className="bg-white text-teal-600 px-6 py-3 rounded-full font-bold hover:bg-yellow-300 hover:text-teal-700 transition hover:scale-105 cursor-pointer shadow-lg"
              >
                Start Learning Free
              </button>
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
          }`}>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              className="w-80 h-56 object-cover rounded-2xl shadow-2xl"
              alt="courses"
            />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-3 animate-bounce">
              <p className="text-xs font-bold text-teal-600">🎓 10K+ Graduates</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="bg-white py-8 px-20 shadow-sm sticky top-16 z-40">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-gray-500 text-sm font-medium">Filter:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                activeCategory === cat
                  ? "bg-teal-600 text-white shadow-md scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-teal-50 hover:text-teal-600"
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-gray-400 text-sm">{filtered.length} courses found</span>
        </div>
      </section>

      {/* COURSES GRID */}
      <section className="py-16 px-20">
        <div className="grid md:grid-cols-3 gap-8">
          {filtered.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={c.img}
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                  alt={c.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
                <span className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full ${levelColor[c.level]}`}>
                  {c.level}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{c.icon}</span>
                  <span className="text-xs text-teal-500 font-semibold bg-teal-50 px-2 py-0.5 rounded-full">{c.category}</span>
                </div>

                <h3 className="font-bold text-lg mb-1 group-hover:text-teal-600 transition">{c.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{c.desc}</p>

                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <span>👥 {c.students} students</span>
                  <span>⭐ {c.rating}</span>
                </div>

                <button
                  onClick={() => handleEnroll(c.title)}
                  className="w-full bg-teal-600 text-white py-2 rounded-xl hover:bg-teal-700 transition hover:scale-105 cursor-pointer font-medium"
                >
                  Enroll Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white text-center py-20 px-20">
        <h2 className="text-4xl font-bold mb-4">Can't find what you're looking for? 🔍</h2>
        <p className="mb-8 text-teal-100 text-lg">We're constantly adding new courses. Stay tuned!</p>
        <button
          onClick={openLogin}
          className="bg-white text-teal-600 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 hover:text-teal-700 transition hover:scale-105 cursor-pointer shadow-lg"
        >
          Join & Get Notified
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-10 px-20">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <svg width="30" height="30" viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="10" fill="#0D9488"/>
              <path d="M18 6L8 12V24L18 30L28 24V12L18 6Z" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="1.5"/>
              <path d="M18 10L11 14.5V23.5L18 28L25 23.5V14.5L18 10Z" fill="white"/>
              <text x="18" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0D9488">PE</text>
            </svg>
            <div>
              <p className="font-bold text-sm">Parahyangan Edu</p>
              <p className="text-gray-400 text-xs">© 2026 All rights reserved.</p>
            </div>
          </div>
          <div className="flex gap-8 text-gray-400 text-sm">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/courses" className="hover:text-white transition">Courses</Link>
            <Link to="/about" className="hover:text-white transition">About</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Courses;