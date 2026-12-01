import { useState } from "react";
import { useNavigate} from "react-router";
import api from "../api/axios";

export default function Login() {
    const [form, setForm]=useState({
        email:"",
        password:""
    })
    const [msg,setMsg]=useState("");
    const navigate=useNavigate();

    const handleChange=(e) =>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const res = await api.post("/auth/login", form);
            console.log(res, "data");
            //save tokento localstorage
            localStorage.setItem("token",res.data.token);
            localStorage.setItem("userId",res.data.user.id);

            setMsg("LoginSuccessful");
            //Redirect to Home page after 1 second
            setTimeout(()=>{
                navigate("/");
            },1000);

        }catch(err){
            setMsg(err.response?.data?.massage || "An error occurred")
        }
    }
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-6 text-center">Login to your Account</h2>
                {msg &&(
                    <div className="mb-4 text-center text-sm text-red-600 font-medium">
                        {msg}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                    name='email'
                    type="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    />
                    <input
                    name='password'
                    type="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    />
                    <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"required
                    >
                        Login
                    </button>

                </form>
            </div>
        </div>
    )
}