import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface HomeProps {
  openLogin: () => void;
}

function Home({ openLogin }: HomeProps) {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard");

    setTimeout(() => setIsVisible(true), 100);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const courses = [
    { title: "Fullstack Web Dev", desc: "HTML, CSS, JS, React", icon: "💻", students: "2.4k" },
    { title: "UI UX Design", desc: "Figma & Design System", icon: "🎨", students: "1.8k" },
    { title: "Data Science", desc: "Python & Machine Learning", icon: "📊", students: "3.1k" },
    { title: "Mobile Dev", desc: "Flutter & React Native", icon: "📱", students: "1.2k" },
  ];

  const stats = [
    { value: "10K+", label: "Students" },
    { value: "200+", label: "Courses" },
    { value: "50+", label: "Instructors" },
    { value: "95%", label: "Satisfaction" },
  ];

  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen overflow-x-hidden">

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? "bg-white shadow-lg" : "bg-transparent"
      }`}>
        <div className="flex justify-between items-center px-20 py-4">

          {/* LOGO */}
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
            <li><Link to="/courses" className="hover:text-teal-600 font-medium transition">Courses</Link></li>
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
      <section className="min-h-screen bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-400 flex items-center px-20 pt-20">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-10">

          {/* LEFT */}
          <div className={`max-w-xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
          }`}>
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full mb-4 inline-block">
              🚀 #1 Online Learning Platform
            </span>
            <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
              Build Your Future With
              <span className="text-yellow-300"> Online Learning</span>
            </h1>
            <p className="text-teal-100 mb-8 text-lg">
              Learn programming, design, and technology from industry experts. Join 10,000+ students already learning.
            </p>
            <div className="flex gap-4">
              <button
                onClick={openLogin}
                className="bg-white text-teal-600 px-6 py-3 rounded-full font-bold hover:bg-yellow-300 hover:text-teal-700 transition hover:scale-105 cursor-pointer shadow-lg"
              >
                Start Learning Free
              </button>
              <Link
                to="/courses"
                className="border-2 border-white text-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-teal-600 transition"
              >
                Browse Courses →
              </Link>
            </div>
          </div>

          {/* RIGHT - Floating cards */}
          <div className={`relative w-96 h-80 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
          }`}>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              className="w-72 h-64 object-cover rounded-2xl shadow-2xl absolute top-0 right-0"
              alt="learning"
            />
            {/* Floating badge */}
            <div className="absolute -left-4 top-10 bg-white rounded-2xl shadow-xl p-3 animate-bounce">
              <p className="text-xs font-bold text-gray-700">🎉 New Course!</p>
              <p className="text-xs text-gray-500">React Advanced</p>
            </div>
            <div className="absolute -left-4 bottom-10 bg-white rounded-2xl shadow-xl p-3">
              <p className="text-xs font-bold text-teal-600">✅ 2,400+ Students</p>
              <p className="text-xs text-gray-500">joined this month</p>
            </div>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="bg-white py-12 px-20">
        <div className="grid grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div key={i} className="hover:scale-105 transition cursor-default">
              <p className="text-3xl font-bold text-teal-600">{s.value}</p>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUSTED */}
      <section className="bg-gray-50 py-8 text-center">
        <p className="text-gray-400 text-sm mb-4">Trusted by learners from</p>
        <div className="flex justify-center gap-12 text-gray-300 font-bold text-lg">
          {["Google", "Microsoft", "Tokopedia", "Gojek", "Traveloka"].map((brand) => (
            <span key={brand} className="hover:text-teal-500 transition cursor-default">{brand}</span>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section className="py-20 px-20 bg-white">
        <div className="text-center mb-12">
          <span className="text-teal-500 font-semibold text-sm">WHAT WE OFFER</span>
          <h2 className="text-3xl font-bold mt-2">Popular Courses</h2>
          <p className="text-gray-500 mt-2">Learn from the best, build the best</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {courses.map((c, i) => (
            <div
              key={i}
              className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition duration-300 cursor-pointer group"
            >
              <div className="text-4xl mb-3">{c.icon}</div>
              <h3 className="font-bold mb-1 group-hover:text-teal-600 transition">{c.title}</h3>
              <p className="text-gray-500 text-sm mb-3">{c.desc}</p>
              <p className="text-xs text-teal-500 font-semibold">👥 {c.students} students</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/courses"
            className="bg-teal-600 text-white px-8 py-3 rounded-full hover:bg-teal-700 transition hover:scale-105 inline-block"
          >
            View All Courses →
          </Link>
        </div>
      </section>

      {/* WHY */}
      <section className="py-20 px-20 bg-gray-50 text-center">
        <span className="text-teal-500 font-semibold text-sm">WHY US</span>
        <h2 className="text-3xl font-bold mt-2 mb-12">Why Choose ParahyanganEdu</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "🏆", title: "Expert Instructors", desc: "Learn from professionals with years of industry experience." },
            { icon: "⏰", title: "Flexible Learning", desc: "Study at your own pace, anytime and anywhere you want." },
            { icon: "🛠️", title: "Real Projects", desc: "Build a strong portfolio with hands-on real world projects." },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition duration-300">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-20 px-20 bg-white text-center">
        <span className="text-teal-500 font-semibold text-sm">TESTIMONIALS</span>
        <h2 className="text-3xl font-bold mt-2 mb-12">What Our Students Say</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Andi Pratama", role: "Frontend Developer", text: "ParahyanganEdu changed my career! The courses are top-notch.", avatar: "AP" },
            { name: "Siti Rahma", role: "UI UX Designer", text: "Best platform for learning design. Highly recommended!", avatar: "SR" },
            { name: "Budi Santoso", role: "Data Analyst", text: "The instructors are amazing and content is very practical.", avatar: "BS" },
          ].map((t, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <p className="text-gray-600 italic mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3 justify-center">
                <div className="w-10 h-10 rounded-full bg-teal-500 text-white flex items-center justify-center font-bold text-sm">
                  {t.avatar}
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white text-center py-20 px-20">
        <h2 className="text-4xl font-bold mb-4">Ready to Start Learning? 🚀</h2>
        <p className="mb-8 text-teal-100 text-lg">Join thousands of students improving their skills today</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={openLogin}
            className="bg-white text-teal-600 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 hover:text-teal-700 transition hover:scale-105 cursor-pointer shadow-lg"
          >
            Get Started Free
          </button>
          <Link
            to="/courses"
            className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-teal-600 transition"
          >
            Browse Courses
          </Link>
        </div>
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

export default Home;