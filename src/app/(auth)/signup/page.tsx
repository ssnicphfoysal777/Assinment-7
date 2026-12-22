
"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { signIn, signUp } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  // Password Show / Hide State
  const [isVisible, setIsVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const router = useRouter();

  // Signup Form Data State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Signup Button Click Function
  const handleSignup = async (
    e: React.SyntheticEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    // Password Match Validation
    if (password !== confirmPassword) {
      toast.error("পাসওয়ার্ড দুটি মিলছে না!");
      return;
    }

    try {
      const { data: resData, error } = await signUp.email({
        email,
        password,
        name,
      });

      if (error) {
        toast.error(error.message || "সাইন আপ করা যায়নি!");
        return;
      }

      if (resData?.user) {
        toast.success("Account Created Successfully!");
        router.push("/signin");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error("অ্যাকাউন্ট তৈরি করা যায়নি!");
    }
  };

  // Google Signup Function
  const handleGoogleSignup = async () => {
    try {
      const { data, error } = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        console.error("Google Signup Error:", error);
        toast.error(error.message || "Google দিয়ে সাইন আপ করা যায়নি!");
        return;
      }

      console.log("Google Signup:", data);
    } catch (error) {
      console.error("Google Signup Error:", error);
      toast.error("Google দিয়ে সাইন আপ করা যায়নি!");
    }
  };

  // GitHub Signup Function
  const handleGithubSignup = async () => {
    try {
      const { data, error } = await signIn.social({
        provider: "github",
        callbackURL: "/",
      });

      if (error) {
        console.error("GitHub Signup Error:", error);
        toast.error(error.message || "GitHub দিয়ে সাইন আপ করা যায়নি!");
        return;
      }

      console.log("GitHub Signup:", data);
    } catch (error) {
      console.error("GitHub Signup Error:", error);
      toast.error("GitHub দিয়ে সাইন আপ করা যায়নি!");
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F5F0] flex flex-col items-center justify-center px-4 py-8">

      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="text-2xl font-bold text-[#202820]">
          অ্যাকাউন্ট তৈরি করুন
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          বিনা খরচে সাইন আপ করে সব ফিচার চালু করুন।
        </p>
      </div>

      {/* Signup Card Section */}
      <div className="w-full max-w-78 bg-[#FAFCFA] border border-[#E1E9E1] rounded-xl p-4.5">

        {/* Signup Form Section */}
        <form className="space-y-3.5" onSubmit={handleSignup}>

          {/* Name Input */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              নাম
            </label>

            <input
              type="text"
              placeholder="@example:MD.Foysal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-7.5 rounded-md border border-[#E1E9E1] bg-transparent px-2.5 text-xs outline-none"
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              ইমেইল
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-7.5 rounded-md border border-[#E1E9E1] bg-transparent px-2.5 text-xs outline-none"
            />
          </div>

          {/* Password Input with Show / Hide */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              পাসওয়ার্ড
            </label>

            <div className="relative">
              <input
                type={isVisible ? "text" : "password"}
                placeholder="কমপক্ষে ৮ অক্ষর"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-7.5 rounded-md border border-[#E1E9E1] bg-transparent px-2.5 pr-9 text-xs outline-none"
              />

              {/* Password Eye Button */}
              <button
                type="button"
                onClick={() => setIsVisible(!isVisible)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label={isVisible ? "Hide password" : "Show password"}
              >
                {isVisible ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              পাসওয়ার্ড নিশ্চিত করুন
            </label>

            <div className="relative">
              <input
                type={isConfirmVisible ? "text" : "password"}
                placeholder="আবার লিখুন"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-7.5 rounded-md border border-[#E1E9E1] bg-transparent px-2.5 pr-9 text-xs outline-none"
              />

              {/* Confirm Password Eye Button */}
              <button
                type="button"
                onClick={() => setIsConfirmVisible(!isConfirmVisible)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label={
                  isConfirmVisible
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {isConfirmVisible ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
          </div>

          {/* Signup Submit Button */}
          <button
            type="submit"
            className="w-full h-7.75 rounded-md bg-[#078A43] text-white text-xs font-medium shadow-md mt-1"
          >
            অ্যাকাউন্ট তৈরি করুন
          </button>

          {/* Divider Section */}
          <div className="flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-[#E0E5E0]" />

            <span className="text-xs text-gray-500">
              অথবা
            </span>

            <div className="flex-1 h-px bg-[#E0E5E0]" />
          </div>

          {/* Google and GitHub Buttons */}
          <div className="grid grid-cols-2 gap-2">

            {/* Google Signup Button */}
            <button
              type="button"
              onClick={handleGoogleSignup}
              className="h-7.75 flex items-center justify-center gap-1.5 rounded-md border border-[#E1E9E1] text-[10px] font-medium text-gray-700"
            >
              <span className="text-sm font-bold text-blue-500">
                G
              </span>

              Google দিয়ে চালিয়ে যান
            </button>

            {/* GitHub Signup Button */}
            <button
              type="button"
              onClick={handleGithubSignup}
              className="h-7.75 flex items-center justify-center gap-1.5 rounded-md border border-[#E1E9E1] text-[10px] font-medium text-gray-700"
            >
              <span className="text-sm font-bold">
                ◉
              </span>

              GitHub দিয়ে চালিয়ে যান
            </button>

          </div>

          {/* Sign In Page Link */}
          <p className="text-center text-xs text-gray-600 pt-1">
            অ্যাকাউন্ট আছে?{" "}

            <Link
              href="/signin"
              className="text-[#078A43] font-medium"
            >
              সাইন ইন করুন
            </Link>
          </p>

        </form>
      </div>

      {/* Footer Section */}
      <Link
        href="/"
        className="text-xs text-gray-400 mt-5"
      >
        ← হোম পেজে ফিরে যান
      </Link>

    </div>
  );
}
