"use client";

import { useState, ChangeEvent, FormEvent } from "react";

export default function Account() {
    const [mode, setMode] = useState<"login" | "register">("login");

    const [loginForm, setLoginForm] = useState({
        email: "",
        password: "",
    });

    const [registerForm, setRegisterForm] = useState({
        fullName: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
        education: "",
    });

    const handleLoginChange = (e: ChangeEvent<HTMLInputElement>) => {
        setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
    };

    const handleRegisterChange = (e: ChangeEvent<HTMLInputElement>) => {
        setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
    };

    const handleLoginSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log("Login Data:", loginForm);
    };

    const handleRegisterSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (registerForm.password !== registerForm.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        console.log("Register Data:", registerForm);
    };

    return (
        <div
            className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1740&q=80')",
            }}
        >
            {/* Glassy background overlay */}
            <div className="absolute inset-0 bg-white/20 backdrop-blur-2xl z-0"></div>

            {/* White card form */}
            <div className="relative z-10 bg-white shadow-2xl rounded-xl p-8 w-full max-w-md">
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    {mode === "login" ? "Login" : "Register"}
                </h1>

                {mode === "login" ? (
                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={loginForm.email}
                            onChange={handleLoginChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={loginForm.password}
                            onChange={handleLoginChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <button
                            type="submit"
                            className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                            Login
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleRegisterSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={registerForm.fullName}
                            onChange={handleRegisterChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={registerForm.email}
                            onChange={handleRegisterChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <input
                            type="tel"
                            name="mobile"
                            placeholder="Mobile Number"
                            pattern="[0-9]{10}"
                            value={registerForm.mobile}
                            onChange={handleRegisterChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={registerForm.password}
                            onChange={handleRegisterChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={registerForm.confirmPassword}
                            onChange={handleRegisterChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <input
                            type="text"
                            name="education"
                            placeholder="Education"
                            value={registerForm.education}
                            onChange={handleRegisterChange}
                            required
                            className="w-full p-3 border rounded-lg"
                        />
                        <button
                            type="submit"
                            className="w-full p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                            Register
                        </button>
                    </form>
                )}

                <p className="mt-4 text-center text-gray-700">
                    {mode === "login" ? (
                        <>
                            Don't have an account?{" "}
                            <button
                                onClick={() => setMode("register")}
                                className="text-blue-600 hover:underline"
                            >
                                Register
                            </button>
                        </>
                    ) : (
                        <>
                            Already have an account?{" "}
                            <button
                                onClick={() => setMode("login")}
                                className="text-blue-600 hover:underline"
                            >
                                Login
                            </button>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}
