
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { signIn } from "@/app/lib/auth-client";

export default function SigninPage() {
  // Show Protected Route Notification
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("required") === "1") {
      toast.info(
        "এই পেজটি অ্যাক্সেস করতে প্রথমে আপনাকে সাইন ইন করতে হবে।",
        {
          id: "protected-route-notice",
          duration: 3000,
        }
      );
    }
  }, []);

  // Password Show / Hide State
  const [isVisible, setIsVisible] = useState(false);

  // Sign In Form Data State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Email Sign In Function
  const handleSignin = async (
    e: React.SyntheticEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const { data: resData, error } = await signIn.email({
      email: email,
      password: password,
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message as string);
      return;
    }

    console.log(resData);
    toast.success("সাইন ইন সফল হয়েছে!");
  };

  // GitHub Sign In Function
  const handleGithubSignin = async () => {
    try {
      const { data, error } = await signIn.social({
        provider: "github",
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      console.log(data);
    } catch (error) {
      console.error("GitHub Sign In Error:", error);
      toast.error("GitHub দিয়ে সাইন ইন করা যায়নি!");
    }
  };

  // Google Sign In Function
  const handleGoogleSignin = async () => {
    const { data, error } = await signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    console.log(data);
  };

  return (
    <div className="flex-1 min-h-[calc(100vh-120px)] bg-[#F0F5F0] flex flex-col items-center justify-center px-4 py-8">

      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="text-2xl font-bold text-[#202820]">
          সাইন ইন করুন
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          আপনার অ্যাকাউন্টে সাইন ইন করে সব ফিচার চালু করুন।
        </p>
      </div>

      {/* Sign In Card Section */}
      <div className="w-full max-w-78 bg-[#FAFCFA] border border-[#E1E9E1] rounded-xl p-4.5">

        {/* Sign In Form Section */}
        <form className="space-y-3.5" onSubmit={handleSignin}>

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

          {/* Password Input */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              পাসওয়ার্ড
            </label>

            <div className="relative">
              <input
                type={isVisible ? "text" : "password"}
                placeholder="আপনার পাসওয়ার্ড লিখুন"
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

          {/* Sign In Submit Button */}
          <button
            type="submit"
            className="w-full h-7.75 rounded-md bg-[#078A43] text-white text-xs font-medium shadow-md mt-1"
          >
            সাইন ইন করুন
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

            {/* Google Sign In Button */}
            <button
              type="button"
              onClick={handleGoogleSignin}
              className="h-7.75 flex items-center justify-center gap-1.5 rounded-md border border-[#E1E9E1] text-[10px] font-medium text-gray-700"
            >
              <span className="text-sm font-bold text-blue-500">
                G
              </span>

              Google দিয়ে চালিয়ে যান
            </button>

            {/* GitHub Sign In Button */}
            <button
              type="button"
              onClick={handleGithubSignin}
              className="h-7.75 flex items-center justify-center gap-1.5 rounded-md border border-[#E1E9E1] text-[10px] font-medium text-gray-700"
            >
              <span className="text-sm font-bold">
                ◉
              </span>

              GitHub দিয়ে চালিয়ে যান
            </button>

          </div>

          {/* Sign Up Page Link */}
          <p className="text-center text-xs text-gray-600 pt-1">
            অ্যাকাউন্ট নেই?{" "}

            <Link
              href="/signup"
              className="text-[#078A43] font-medium"
            >
              সাইন আপ করুন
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
