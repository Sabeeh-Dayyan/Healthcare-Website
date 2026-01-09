"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.email && formData.password) {
      router.push("/");
    } else {
      setError("Please check your credentials and try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link href="/">
              <h3 className="text-[#1B3B36] mb-2 font-playfair text-2xl">PrevHealth</h3>
            </Link>
            <h2 className="text-3xl mb-3 font-playfair text-[#1B3B36]">Welcome Back</h2>
            <p className="text-[#6B7280] font-inter">
              Sign in to access your patient portal and manage your health.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-red-800 font-inter">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#1B3B36] mb-2 font-inter">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3B36] focus:border-transparent font-inter"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-[#1B3B36] font-inter">
                  Password
                </label>
                <Link 
                  href="#" 
                  className="text-sm text-[#1B3B36] hover:text-[#C5A572] font-inter"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3B36] focus:border-transparent font-inter"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1B3B36]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full px-8 py-4 bg-[#1B3B36] text-white rounded-full hover:bg-[#244c43] transition-all duration-300 font-inter font-medium"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-[#6B7280] font-inter">
            Don't have an account?{" "}
            <Link href="/signup" className="text-[#1B3B36] hover:text-[#C5A572] font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image/Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#1B3B36] items-center justify-center p-12 text-white">
        <div className="max-w-md text-center">
          <h2 className="text-4xl mb-6 font-playfair">Your Health, Always Connected</h2>
          <p className="text-xl text-gray-200 font-inter leading-relaxed">
            Access your health records, communicate with your care team, and manage your wellness journey all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}