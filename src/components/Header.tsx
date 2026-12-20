
"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "@/app/lib/auth-client";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  // Dropdown State
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Bangladesh Current Date
  const currentDate = new Intl.DateTimeFormat("bn-BD", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  // User Session
  const { data, isPending } = useSession();

  // User Information
  const userName = data?.user?.name || "User";
  const userEmail = data?.user?.email || "";
  const userInitial = userName.charAt(0).toUpperCase();
  const userImage = data?.user?.image;

  // Sign Out Function
  const handleSignOut = async () => {
    try {
      await signOut();
      setIsDropdownOpen(false);
      router.push("/signin");
      router.refresh();
    } catch (error) {
      console.error("Sign Out Failed:", error);
    }
  };

  return (
    <header className="w-full border-b border-gray-100 bg-[#FAFCFA]">
      <div className="mx-auto flex h-12.5 max-w-212.5 items-center justify-between px-3">

        {/* Logo & Website Name */}
        <div className="flex items-center gap-2.5">
          <Link href="/">
            <div className="flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-[#008C45]">
              <img
                src="/images/shopping-cart.svg"
                alt="Shopping Cart Logo"
                className="h-7 w-7 object-contain"
              />
            </div>
          </Link>

          {/* Website Title & Date */}
          <div className="flex flex-col">
            <h1 className="text-[15px] font-bold leading-4 text-[#26332B]">
              বাজার দর
            </h1>

            <p className="mt-0.5 text-[9px] text-gray-500">
              {currentDate}
            </p>
          </div>
        </div>

        {/* Logged Out: Sign In & Sign Up */}
        {!isPending && !data?.user && (
          <div className="flex items-center gap-2">

            {/* Sign In */}
            <Link
              href="/signin"
              className={`rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors ${
                pathname === "/signin"
                  ? "bg-[#008C45] text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              Sign In
            </Link>

            {/* Sign Up */}
            <Link
              href="/signup"
              className={`rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors ${
                pathname === "/signup"
                  ? "bg-[#008C45] text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              Sign Up
            </Link>

          </div>
        )}

        {/* Logged In: User Profile & Dropdown */}
        {!isPending && data?.user && (
          <div className="relative flex items-center gap-1.5">

            {/* Profile Avatar */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center"
            >
              <div className="relative flex h-6.75 w-6.75 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E5E7EB] text-[11px] font-semibold text-gray-700">

                {userImage ? (
                  <>
                    {userInitial}
                    <img
                      src={userImage}
                      alt="User Profile"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="absolute inset-0 h-full w-full rounded-full object-cover"
                    />
                  </>
                ) : (
                  userInitial
                )}

              </div>
            </button>

            {/* User Name */}
            <Link
              href="/profile"
              className="text-[11px] font-medium text-gray-700 hover:text-[#008C45]"
            >
              {userName}
            </Link>

            {/* Dropdown Icon */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              aria-label="Toggle profile menu"
            >
              <ChevronDown
                size={12}
                className={`text-gray-500 transition-transform ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">

                {/* User Information */}
                <div className="border-b border-gray-100 px-2 py-2">
                  <p className="text-[12px] font-semibold text-gray-800">
                    {userName}
                  </p>

                  <p className="mt-0.5 break-all text-[10px] text-gray-500">
                    {userEmail}
                  </p>
                </div>

                {/* My Profile */}
                <Link
                  href="/profile"
                  onClick={() => setIsDropdownOpen(false)}
                  className="mt-1 flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-[11px] font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <UserRound size={14} />
                  আমার প্রোফাইল
                </Link>

                {/* Sign Out */}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-[11px] font-medium text-red-600 transition-colors hover:bg-red-50"
                >
                  <LogOut size={14} />
                  সাইন আউট
                </button>

              </div>
            )}

          </div>
        )}

      </div>
    </header>
  );
}
