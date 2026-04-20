
import { useDispatch } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(loginUser(form));
    navigate("/products");
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="p-6 bg-white shadow rounded w-80">
        <h2 className="text-xl mb-4">Login</h2>
        <input className="border p-2 w-full mb-2" placeholder="username"
          onChange={(e)=>setForm({...form, username:e.target.value})}/>
        <input type="password" className="border p-2 w-full mb-2" placeholder="password"
          onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <button className="bg-blue-500 text-white w-full p-2 rounded">Login</button>
      </form>
    </div>
  );
}
