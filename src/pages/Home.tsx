import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface HomeProps {
  openLogin: () => void;
}

function Home({ openLogin }: HomeProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard");
  }, []);

  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-20 py-5 bg-white shadow">
        <h2 className="text-teal-600 font-bold text-xl">ParahyanganEdu</h2>
        <ul className="hidden md:flex gap-8">
          <li><Link to="/" className="hover:text-teal-600">Home</Link></li>
          <li><Link to="/courses" className="hover:text-teal-600">Courses</Link></li>
          <li><Link to="/about" className="hover:text-teal-600">About</Link></li>
        </ul>
        <button
          onClick={openLogin}
          className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition cursor-pointer text-sm"
        >
          Get Started
        </button>
      </nav>

      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 md:py-20 text-center md:text-left">
        <div className="max-w-lg">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Build Your Future With Online Learning
          </h1>
          <p className="text-gray-500 mb-6">
            Learn programming, design, and technology skills.
          </p>
          <Link
            to="/courses"
            className="bg-teal-600 text-white px-6 py-3 rounded hover:bg-teal-700 transition"
          >
            Explore Courses
          </Link>
        </div>
        <img
          className="w-full md:w-[450px] rounded-lg mt-6 md:mt-0"
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="learning"
        />
      </section>

      {/* TRUSTED */}
      <section className="bg-white py-10 text-center">
        <p className="text-gray-500 mb-4">Trusted by learners from</p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-gray-400 font-bold">
          <span>Google</span>
          <span>Microsoft</span>
          <span>Tokopedia</span>
          <span>Gojek</span>
        </div>
      </section>

      {/* WHY */}
      <section className="text-center py-20 px-6 md:px-5">
        <h2 className="text-2xl font-bold mb-10">Why Choose ParahyanganEdu</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8 mt-10">
          <div className="bg-white p-6 w-full md:w-64 rounded shadow hover:scale-105 transition">
            <h3 className="font-bold mb-2">Expert Instructors</h3>
            <p className="text-gray-500">Learn from professionals.</p>
          </div>
          <div className="bg-white p-6 w-full md:w-64 rounded shadow hover:scale-105 transition">
            <h3 className="font-bold mb-2">Flexible Learning</h3>
            <p className="text-gray-500">Learn anytime.</p>
          </div>
          <div className="bg-white p-6 w-full md:w-64 rounded shadow hover:scale-105 transition">
            <h3 className="font-bold mb-2">Real Projects</h3>
            <p className="text-gray-500">Build portfolio.</p>
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="bg-white py-20 px-6 md:px-10 text-center">
        <h2 className="text-3xl font-bold mb-10">Popular Courses</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          <div className="bg-gray-50 p-6 rounded shadow w-full md:w-72">
            <h3 className="font-bold mb-2">Fullstack Web Dev</h3>
            <p className="text-gray-500">HTML, CSS, JS, React</p>
          </div>
          <div className="bg-gray-50 p-6 rounded shadow w-full md:w-72">
            <h3 className="font-bold mb-2">UI UX Design</h3>
            <p className="text-gray-500">Figma & Design System</p>
          </div>
          <div className="bg-gray-50 p-6 rounded shadow w-full md:w-72">
            <h3 className="font-bold mb-2">Data Science</h3>
            <p className="text-gray-500">Python & Machine Learning</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600 text-white text-center py-20 px-6">
        <h2 className="text-3xl font-bold mb-4">Start Learning Today 🚀</h2>
        <p className="mb-6">Join thousands of students improving their skills</p>
        <Link to="/courses" className="bg-white text-teal-600 px-6 py-3 rounded">
          Get Started
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white text-center py-5">
        © 2026 ParahyanganEdu. All rights reserved.
      </footer>

    </div>
  );
}

export default Home;