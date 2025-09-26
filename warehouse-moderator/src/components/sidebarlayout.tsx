"use client";
import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="header w-full flex items-center justify-between py-4 px-6 shadow-custom z-20">
        {/* Hamburger Button */}
        <button
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
          className="flex flex-col space-y-1 cursor-pointer"
        >
          <span className="block w-6 h-0.5 bg-current"></span>
          <span className="block w-6 h-0.5 bg-current"></span>
          <span className="block w-6 h-0.5 bg-current"></span>
        </button>

        {/* Title */}
        <h1 className="text-2xl font-bold text-center flex-grow">
          Warehouse Moderator App
        </h1>

        {/* Theme toggle */}
        <ThemeToggle />
      </header>

      {/* Sidebar (slide in/out) */}
      <div
        className={`sidebar fixed top-0 left-0 h-full w-64 shadow-custom transform transition-transform duration-300 z-30 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="absolute top-4 right-4 cursor-pointer text-inherit"
        >
          ✕
        </button>

        <nav className="mt-12 space-y-4 px-6">
          <Link href="/" className="block text-lg text-inherit hover:text-blue-500">
            Home
          </Link>
          <Link href="/dashboard" className="block text-lg text-inherit hover:text-blue-500">
            Dashboard
          </Link>
          <Link href="/products" className="block text-lg text-inherit hover:text-blue-500">
            Products
          </Link>
          <Link href="/settings" className="block text-lg text-inherit hover:text-blue-500">
            Settings
          </Link>
        </nav>
      </div>

      {/* Page Content */}
      <div className="flex-grow flex items-center justify-center p-6">
        {children}
      </div>
    </main>
  );
}
