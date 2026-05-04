import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/Home.tsx";
import LoginPage from "./Layout/pages/Login.tsx";
import LoginModal from "./Component/LoginModal.tsx";
import Register from "./Layout/pages/Register.tsx";
import Courses from "./pages/Courses.tsx";
import About from "./pages/About.tsx";
import Dashboard from "./pages/Dashboard3.tsx";
import MyCourses from "./pages/MyCourses.tsx";
import ProtectedRoute from "./Component/ProtectedRoute.tsx";
import UserDetail from "./pages/UserDetail.tsx";
import UserList from "./pages/UseList.tsx";

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

function App() {
  const [showLogin, setShowLogin] = useState(false);



  return (
    <>
      <Routes>
        <Route path="/" element={<Home openLogin={() => setShowLogin(true)} />} />
        <Route path="/courses" element={<Courses openLogin={() => setShowLogin(true)} />} />
        <Route path="/about" element={<About openLogin={() => setShowLogin(true)} />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-courses"
          element={
            <ProtectedRoute>
              <MyCourses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <UserList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/users/:id"
          element={
            <ProtectedRoute>
              <UserDetail />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register openLogin={() => setShowLogin(true)} />} />
      </Routes>

      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} />
      )}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </>
  );
}

export default AppWrapper;