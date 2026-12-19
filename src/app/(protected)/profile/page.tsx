
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, updateUser, signOut } from "@/app/lib/auth-client";
import { LogOut, User } from "lucide-react";
import { toast } from "sonner";

export default function ProfilePage() {
  const router = useRouter();

  // User Session
  const { data, isPending } = useSession();
  const user = data?.user;

  // Name State
  const [name, setName] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  // Set User Name
  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user?.name]);

  // Update Name Function
  const handleUpdate = async () => {
    const updatedName = name.trim();

    if (!updatedName) {
      toast.error("নাম লিখুন!");
      return;
    }

    if (updatedName === user?.name) {
      toast.info("নামে কোনো পরিবর্তন করা হয়নি।");
      return;
    }

    try {
      setIsUpdating(true);

      const { error } = await updateUser({
        name: updatedName,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("নাম সফলভাবে আপডেট হয়েছে!");
      router.refresh();

    } catch (error) {
      console.error(error);
      toast.error("নাম আপডেট করা যায়নি!");
    } finally {
      setIsUpdating(false);
    }
  };

  // Sign Out Function
  const handleSignOut = async () => {
    try {
      const { error } = await signOut();

      if (error) {
        toast.error(error.message);
        return;
      }

      router.push("/signin");
      router.refresh();

    } catch (error) {
      console.error(error);
      toast.error("Sign Out করা যায়নি!");
    }
  };

  // Loading State
  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F0F5F0]">
        <p className="text-sm text-gray-500">Loading Profile...</p>
      </div>
    );
  }

  // Login Check
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F0F5F0]">
        <button
          onClick={() => router.push("/signin")}
          className="rounded-md bg-[#008C45] px-5 py-2 text-sm text-white"
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F0F5F0] px-4 py-16">

      {/* Profile Content */}
      <div className="mx-auto w-full max-w-108">

        {/* Page Heading */}
        <div className="mb-4">
          <h1 className="text-base font-bold text-[#26332B]">
            আমার প্রোফাইল
          </h1>

          <p className="mt-1 text-[11px] text-gray-500">
            আপনার ব্যক্তিগত তথ্য এখানে দেখুন
          </p>
        </div>

        {/* User Information Card */}
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-[#E1E9E1] bg-[#FAFCFA] p-4">

          {/* User Details */}
          <div className="flex min-w-0 items-center gap-3">

            {/* Profile Image */}
            {user.image ? (
              <img
                src={user.image}
                alt="Profile"
                className="h-11 w-11 shrink-0 rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5E7EB] text-base font-bold text-gray-700">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            {/* Name & Email */}
            <div className="min-w-0">
              <h2 className="truncate text-xs font-semibold text-[#26332B]">
                {user.name}
              </h2>

              <p className="mt-1 truncate text-[10px] text-gray-500">
                {user.email}
              </p>
            </div>
          </div>

          {/* Sign Out Button */}
          <button
            type="button"
            onClick={handleSignOut}
            className="flex shrink-0 items-center gap-1 rounded-md border border-red-400 px-2.5 py-1.5 text-[10px] font-medium text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={12} />
            সাইন আউট
          </button>

        </div>

        {/* Profile Information Card */}
        <div className="rounded-xl border border-[#E1E9E1] bg-[#FAFCFA] p-4">

          {/* Card Heading */}
          <h2 className="mb-5 text-xs font-bold text-[#26332B]">
            তথ্য
          </h2>

          {/* Name Input */}
          <div className="mb-3">
            <label className="mb-2 block text-[10px] font-medium text-gray-700">
              নাম
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="আপনার নাম লিখুন"
              disabled={isUpdating}
              className="h-8 w-full rounded-md border border-[#E1E9E1] bg-[#FAFCFA] px-3 text-[11px] text-[#26332B] outline-none focus:border-[#008C45] disabled:opacity-60"
            />
          </div>

          {/* Update Button */}
          <button
            type="button"
            onClick={handleUpdate}
            disabled={isUpdating}
            className="h-8 w-full rounded-md bg-[#008C45] text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#00783B] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUpdating ? "আপডেট হচ্ছে..." : "আপডেট"}
          </button>

        </div>

      </div>
    </main>
  );
}
