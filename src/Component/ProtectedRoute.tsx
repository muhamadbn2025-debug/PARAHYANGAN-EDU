import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ProtectedRoute({ children }: any) {
  const token = localStorage.getItem("token");
  const [valid, setValid] = useState<boolean | null>(null);

  useEffect(() => {
    if (!token) {
      setValid(false);
      return;
    }
    // cek token ke API
    axios.get("http://127.0.0.1:8000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => setValid(true))
    .catch(() => setValid(false));
  }, []);

  if (valid === null) return <div>Loading...</div>;
  if (!valid) return <Navigate to="/" />;
  return children;
}