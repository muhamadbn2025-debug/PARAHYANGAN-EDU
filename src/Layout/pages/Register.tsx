import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function Register({ openLogin }: any) {
  const navigate = useNavigate();

  const [slide, setSlide] = useState(0);

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const slides = [
    {
      title: "Remote Internship",
      desc: "Join internship programs from top companies.",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    },
    {
      title: "Online Courses",
      desc: "Learn anytime anywhere with flexible learning.",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      title: "Build Portfolio",
      desc: "Work on real projects and grow your career.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    // Validasi field kosong
    if (!form.name || !form.username || !form.email || !form.phone || !form.password) {
      toast.error("Semua field harus diisi!");
      return;
    }

    // Validasi email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      toast.error("Format email tidak valid!");
      return;
    }

    // Validasi password minimal 8 karakter
    if (form.password.length < 8) {
      toast.error("Password minimal 8 karakter!");
      return;
    }

    // Validasi phone minimal 9 angka
    if (form.phone.length < 9) {
      toast.error("Nomor HP tidak valid kurang dari angka!");
      return;
    }

    try {
      if (form.password !== form.confirmPassword) {
        toast.error("Password tidak sama");
        return;
      }

      const fullPhone = "+62" + form.phone.replace(/^0/, "");

      const response = await axios.post(
        "http://127.0.0.1:8000/api/auth/register",
        {
          name: form.name,
          username: form.username,
          email: form.email,
          phone: fullPhone,
          password: form.password,
        }
      );

      // SIMPAN TOKEN
      const token = response.data.data.token;
      localStorage.setItem("token", token);

      // SIMPAN DATA USER
      const user = response.data.data.user;
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Register & Login success 🎉");

      // LANGSUNG KE DASHBOARD
      navigate("/dashboard");

    } catch (error: any) {
      console.log(error.response?.data, "detail error"); 
      toast.error(error.response?.data?.message || "Register gagal email sudah ada yg pake");
    }
  };

  return (
    <div className="flex h-screen">

      {/* LEFT */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-10 bg-white">
        <div className="w-full max-w-md">

          <button
            onClick={() => navigate("/")}
            className="mb-6 text-gray-400 hover:text-black cursor-pointer"
          >
            ← Back
          </button>

          <h1 className="text-3xl font-bold mb-2">
            Create Account
          </h1>

          <p className="text-gray-500 mb-6">
            Start your learning journey 🚀
          </p>

          {/* INPUT */}
          <input
            name="name"
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full mb-4 p-3 text-gray-700 bg-gray-100 rounded-xl outline-none hover:bg-gray-200 transition focus:shadow-md"
          />

          <input
            name="username"
            onChange={handleChange}
            placeholder="Username"
            className="w-full mb-4 p-3 text-gray-700 bg-gray-100 rounded-xl outline-none hover:bg-gray-200 transition focus:shadow-md"
          />

          <input
            name="email"
            onChange={handleChange}
            placeholder="Email"
            className="w-full mb-4 p-3 text-gray-700 bg-gray-100 rounded-xl outline-none hover:bg-gray-200 transition focus:shadow-md"
          />

          {/* PHONE */}
          <div className="mb-4">
            <div className="flex items-center bg-gray-100 rounded-xl px-3 hover:bg-gray-200 transition">
              <div className="flex items-center gap-1 text-gray-700 text-sm pr-2 border-r">
                🇮🇩 +62
              </div>

              <input
                type="tel"
                name="phone"
                onChange={handleChange}
                placeholder="8123456789"
                className="w-full p-3 bg-transparent outline-none text-gray-700"
              />
            </div>
          </div>

          <input
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="Password"
            className="w-full mb-4 p-3 text-gray-700 bg-gray-100 rounded-xl outline-none hover:bg-gray-200 transition focus:shadow-md"
          />

          <input
            type="password"
            name="confirmPassword"
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-full mb-4 p-3 text-gray-700 bg-gray-100 rounded-xl outline-none hover:bg-gray-200 transition focus:shadow-md"
          />

          <button
            onClick={handleRegister}
            className="bg-teal-500 text-white p-3 w-full rounded-lg hover:bg-teal-600 cursor-pointer"
          >
            Register
          </button>

          <p className="text-gray-500 text-xs mt-4 text-center">
            Already have an account?{" "}
            <span
              className="text-teal-500 cursor-pointer font-semibold"
              onClick={() => openLogin()}
            >
              Login
            </span>
          </p>

        </div>
      </div>

      {/* RIGHT SLIDER */}
      <div className="hidden md:flex w-1/2 relative">

        <img
          src={slides[slide].img}
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-teal-500/60"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <h2 className="text-2xl font-bold mb-2">
            {slides[slide].title}
          </h2>

          <p className="text-sm">
            {slides[slide].desc}
          </p>

          <div className="flex gap-2 mt-6">
            {slides.map((_, i) => (
              <div
                key={i}
                onClick={() => setSlide(i)}
                className={`w-2 h-2 rounded-full cursor-pointer ${slide === i ? "bg-white" : "bg-white/40"
                  }`}
              />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}