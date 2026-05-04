import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

interface formLogin {
  email: string;
  password: string;
}

export default function LoginModal({ onClose }: any) {
  const navigate = useNavigate();

  const [form, setForm] = useState<formLogin>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState<boolean>(false);

  const [slide, setSlide] = useState(0);

  const slides = [
    {
      title: "Learn Anytime",
      desc: "Access courses anywhere anytime",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    },
    {
      title: "Upgrade Skills",
      desc: "Boost your career with new skills",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      title: "Build Portfolio",
      desc: "Work on real world projects",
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

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/auth/login",
        form
      );

      console.log(response.data); //  penting buat debug

      const token = response.data.data.token;
      const user = response.data.data.user; //  ambil data user


      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user)); //  simpan user

      // TUTUP MODAL DULU
      onClose();

      // BARU PINDAH HALAMAN

      toast.success("Login Success 🎉");
      navigate("/dashboard");

    } catch (error: any) {
      toast.error("Login gagal");
    }
  };

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative bg-white shadow-xl w-full max-w-4xl rounded-2xl overflow-hidden flex animate-[scaleIn_0.25s_ease]"
        >

          {/* LEFT */}
          <div className="w-full md:w-1/2 p-8 relative">

            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl cursor-pointer"
            >
              ✕
            </button>

            <h1 className="text-3xl text-teal-500 font-bold mb-2">
              Welcome Back 👋
            </h1>

            <p className="text-gray-500 mb-6">
              Sign in to continue learning
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full mb-4 p-3 text-gray-700 bg-gray-100 rounded-xl outline-none hover:bg-gray-200 transition focus:shadow-md"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full mb-4 p-3 text-gray-700 bg-gray-100 rounded-xl outline-none hover:bg-gray-200 transition focus:shadow-md"
              />

              <button
                type="submit"
                disabled={loading}
                className="bg-teal-500 text-white p-3 w-full rounded-lg hover:bg-teal-600 transition cursor-pointer"
              >
                {loading ? "Loading..." : "Log in"}
              </button>
            </form>

            <div className="mt-6">
              <div className="text-center text-gray-400 mb-3">or</div>

              <button className="w-full border p-3 rounded-lg hover:bg-gray-100 flex items-center justify-center gap-2 cursor-pointer">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  className="w-5"
                />
                Sign in with Google
              </button>
            </div>

            <p className="text-gray-500 text-xs mt-4 text-center">
              Don't have an account?{" "}
              <span
                className="text-teal-500 cursor-pointer font-semibold"
                onClick={() => {
                  onClose();
                  navigate("/register");
                }}
              >
                Register
              </span>
            </p>
          </div>

          {/* RIGHT SLIDER */}
          <div className="hidden md:flex w-1/2 relative">

            <img
              src={slides[slide].img}
              className="absolute w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-teal-400/60 to-cyan-400/60"></div>

            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">

              <h1 className="text-2xl font-bold mb-2">
                {slides[slide].title}
              </h1>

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
      </div>

      <ToastContainer />
    </>
  );
}