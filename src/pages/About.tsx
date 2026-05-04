import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

interface AboutProps {
  openLogin: () => void;
}

function About({ openLogin }: AboutProps) {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const team = [
    { name: "Andi Pratama", role: "Frontend Mentor", img: "https://randomuser.me/api/portraits/men/32.jpg", desc: "5+ years React & Vue expert" },
    { name: "Siti Rahma", role: "UI UX Instructor", img: "https://randomuser.me/api/portraits/women/44.jpg", desc: "Figma & design system specialist" },
    { name: "Budi Santoso", role: "Fullstack Developer", img: "https://randomuser.me/api/portraits/men/76.jpg", desc: "Node.js & Laravel architect" },
    { name: "Dewi Kusuma", role: "Data Science Lead", img: "https://randomuser.me/api/portraits/women/68.jpg", desc: "ML & Python enthusiast" },
    { name: "Rafi Akbar", role: "Mobile Dev Mentor", img: "https://randomuser.me/api/portraits/men/55.jpg", desc: "Flutter & React Native pro" },
    { name: "Maya Putri", role: "Community Manager", img: "https://randomuser.me/api/portraits/women/22.jpg", desc: "Building learning communities" },
  ];

  const values = [
    { icon: "🎯", title: "Mission", desc: "Provide high quality education to help people grow their careers and achieve their dreams." },
    { icon: "👁️", title: "Vision", desc: "Become the #1 online learning platform in Southeast Asia by 2030." },
    { icon: "💡", title: "Values", desc: "Accessible, innovative, and impactful education for everyone, everywhere." },
  ];

  const stats = [
    { value: "10K+", label: "Students" },
    { value: "200+", label: "Courses" },
    { value: "50+", label: "Instructors" },
    { value: "15+", label: "Countries" },
  ];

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
            <li><Link to="/courses" className="hover:text-teal-600 font-medium transition">Courses</Link></li>
            <li><Link to="/about" className="text-teal-600 font-bold border-b-2 border-teal-600">About</Link></li>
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
              🏫 About ParahyanganEdu
            </span>
            <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
              Empowering People Through
              <span className="text-yellow-300"> Education</span>
            </h1>
            <p className="text-teal-100 text-lg mb-6">
              ParahyanganEdu is an online learning platform designed to help students and professionals gain valuable digital skills.
            </p>
            <button
              onClick={openLogin}
              className="bg-white text-teal-600 px-6 py-3 rounded-full font-bold hover:bg-yellow-300 hover:text-teal-700 transition hover:scale-105 cursor-pointer shadow-lg"
            >
              Join Us Today
            </button>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
          }`}>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
              className="w-80 h-56 object-cover rounded-2xl shadow-2xl"
              alt="about"
            />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-3 animate-bounce">
              <p className="text-xs font-bold text-teal-600">🌍 15+ Countries</p>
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

      {/* MISSION VISION VALUES */}
      <section className="py-20 px-20 bg-gray-50">
        <div className="text-center mb-12">
          <span className="text-teal-500 font-semibold text-sm">WHO WE ARE</span>
          <h2 className="text-3xl font-bold mt-2">Our Mission, Vision & Values</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition duration-300 text-center">
              <div className="text-5xl mb-4">{v.icon}</div>
              <h3 className="font-bold text-xl mb-3 text-teal-600">{v.title}</h3>
              <p className="text-gray-500 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="bg-white py-20 px-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <img
            className="w-96 rounded-2xl shadow-xl hover:scale-105 transition duration-300"
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
            alt="our story"
          />
          <div>
            <span className="text-teal-500 font-semibold text-sm">OUR STORY</span>
            <h2 className="text-3xl font-bold mb-6 mt-2">Built With Passion For Learning</h2>
            <p className="text-gray-500 mb-4 leading-relaxed">
              ParahyanganEdu was founded with a simple belief — quality education should be accessible to everyone, regardless of their background or location.
            </p>
            <p className="text-gray-500 mb-6 leading-relaxed">
              We collaborate with industry experts to deliver relevant, practical courses that help people land their dream jobs and grow their careers.
            </p>
            <div className="flex gap-4">
              {["🚀 Founded 2024", "🌍 15+ Countries", "⭐ 4.9 Rating"].map((badge) => (
                <span key={badge} className="bg-teal-50 text-teal-600 text-xs font-semibold px-3 py-1 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </div>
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
            { icon: "📈", title: "Career Growth", desc: "Improve your career with practical, real-world skills." },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition duration-300">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-white py-20 px-20 text-center">
        <span className="text-teal-500 font-semibold text-sm">THE PEOPLE</span>
        <h2 className="text-3xl font-bold mt-2 mb-12">Meet Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((t, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg hover:-translate-y-2 transition duration-300 group">
              <div className="relative w-28 h-28 mx-auto mb-4">
                <img
                  className="w-28 h-28 rounded-full object-cover group-hover:scale-110 transition duration-300"
                  src={t.img}
                  alt={t.name}
                />
                <div className="absolute inset-0 rounded-full border-4 border-teal-400 opacity-0 group-hover:opacity-100 transition duration-300" />
              </div>
              <h3 className="font-bold text-lg">{t.name}</h3>
              <p className="text-teal-500 text-sm font-semibold mb-2">{t.role}</p>
              <p className="text-gray-400 text-xs">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white text-center py-20 px-20">
        <h2 className="text-4xl font-bold mb-4">Ready to Join Us? 🚀</h2>
        <p className="mb-8 text-teal-100 text-lg">Be part of our growing community of learners</p>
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

export default About;