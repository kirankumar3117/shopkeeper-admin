"use client";

import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6">
      <h1 className="font-semibold">Admin Panel</h1>

      <button
        onClick={handleLogout}
        className="text-sm bg-gray-200 px-3 py-1 rounded"
      >
        Logout
      </button>
    </header>
  );
}
