'use client'

import type React from "react";
import { useState } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ username: false, password: false });
  const router = useRouter();
const [mounted, setMounted] = useState(false)
  const params = useParams()
  // 1. Move the lang definition inside the component using it
  const lang = params?.lang || "en"
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      username: !username.trim(),
      password: !password.trim(),
    };

    setErrors(newErrors);

    if (!newErrors.username && !newErrors.password) {
      console.log("Login submitted:", { username, password });
    }
  };

  const handleSocialLogin = (provider: "facebook" | "google") => {
    const width = 600;
    const height = 700;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    const authUrls = {
      facebook: "https://www.facebook.com/login",
      google: "https://accounts.google.com/signin",
    };

    window.open(
      authUrls[provider],
      `${provider}-login`,
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  };

  const OrDivider = () => (
    <div className="relative my-4">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-300"></div>
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="px-2 bg-white text-gray-500">Or</span>
      </div>
    </div>
  );

  return (
    <div className=" pt-6 pb-8 px-10">
      {/* ✅ Increased max-width to 460px and padding to p-8 */}
      <div className="w-full max-w-[460px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h1 className="text-lg font-semibold text-center mb-6 text-gray-900">
          Log in to manage ads or post free ad
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username/Phone Field */}
          <div>
            {/* ✅ Label: text-sm, mb-2 */}
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Phone Number or Username <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              {/* ✅ Input: px-3 py-2.5 */}
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrors({ ...errors, username: false });
                }}
                className={`w-full px-3 py-2.5 bg-blue-50/50 border rounded ${
                  errors.username
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                } focus:outline-none focus:ring-1 transition-colors text-sm`}
                placeholder=""
              />
              {errors.username && (
                <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
              )}
            </div>
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">
                Please enter your phone or username
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({ ...errors, password: false });
                }}
                className={`w-full px-3 py-2.5 bg-blue-50/50 border rounded ${
                  errors.password
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                } focus:outline-none focus:ring-1 transition-colors text-sm`}
                placeholder=""
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                Please enter your password
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#00a7e1] hover:bg-[#0095ca] text-white font-medium py-3 rounded transition-colors text-sm"
          >
            Submit
          </button>

          {/* Forgot Password Link */}
          <div className="text-right">
            <Link
              href={`/${lang}/forgot-password`}
              className="text-[#00a7e1] hover:underline text-sm"
            >
              Forgot Password Or Account
            </Link>
          </div>
        </form>

        {/* First "Or" Divider */}
        <OrDivider />

        {/* Social Login Buttons */}
        <div className="flex justify-center gap-3 mb-4">
          <button
            type="button"
            onClick={() => handleSocialLogin("facebook")}
            aria-label="Login with Facebook"
            className="w-12 h-12 bg-[#1877f2] hover:bg-[#166fe5] text-white rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin("google")}
            aria-label="Login with Google"
            className="w-12 h-12 bg-white hover:bg-gray-50 border-2 border-gray-300 rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          </button>
        </div>

        {/* Second "Or" Divider */}
        <OrDivider />

        {/* Create Account Section */}
        <div className="text-left mb-3">
          <p className="text-sm text-gray-900 mb-2">No account yet?</p>
          <button
            type="button"
            onClick={() => router.push(`/${lang}/register`)}
            className="w-full bg-[#ff8c00] hover:bg-[#e67e00] text-white font-medium py-3 rounded transition-colors text-sm"
          >
            Create an Account
          </button>
        </div>

        {/* Terms */}
        <p className="text-xs text-center text-gray-800">
          By continuing, you agree to our{" "}
          <Link href="/posting-rule" className="text-[#00a7e1] hover:underline">
            Posting Rule
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy-policy"
            className="text-[#00a7e1] hover:underline"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
