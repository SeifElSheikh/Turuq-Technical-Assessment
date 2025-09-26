"use client";
import { useState } from "react";
import SidebarLayout from "@/components/sidebarlayout";

export default function HomePage() {
  // State to toggle hover-only vs always-show
  const [showAlways, setShowAlways] = useState(false);

  return (
    <SidebarLayout>
      <section className="flex-grow flex flex-col items-center justify-center space-y-10 p-6">
        {/* Toggle Button (styled as a card) */}
        <button
          onClick={() => setShowAlways(!showAlways)}
          className="card h-20 w-80 mx-auto rounded-2xl p-4 flex items-center justify-center text-center 
                     shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transform transition duration-300
                     font-semibold text-lg"
        >
          {showAlways ? "🔒 Hide" : "👁 Show "}
        </button>

        {/* Cards stacked in a column */}
        <div className="flex flex-col items-center space-y-10 w-full max-w-xl">
          {/* Card 1 */}
          <div className="card group h-44 w-80 mx-auto rounded-2xl p-8 flex flex-col items-center justify-center text-center 
            shadow-lg hover:shadow-2xl hover:-translate-y-1 transform transition duration-300">
            <h2 className="text-2xl font-bold tracking-wide"> Name</h2>
            <p
              className={`mt-2 text-xl font-medium transition-all duration-300 ${
                showAlways ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              Seif El Sheikh
            </p>
          </div>

          {/* Card 2 */}
          <div className="card group h-44 w-80 mx-auto rounded-2xl p-8 flex flex-col items-center justify-center text-center 
            shadow-lg hover:shadow-2xl hover:-translate-y-1 transform transition duration-300">
            <h2 className="text-2xl font-bold tracking-wide"> Age</h2>
            <p
              className={`mt-2 text-xl font-medium transition-all duration-300 ${
                showAlways ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              21
            </p>
          </div>

          {/* Card 3 */}
          <div className="card group h-44 w-80 mx-auto rounded-2xl p-8 flex flex-col items-center justify-center text-center 
            shadow-lg hover:shadow-2xl hover:-translate-y-1 transform transition duration-300">
            <h2 className="text-2xl font-bold tracking-wide">Email Address</h2>
            <p
              className={`mt-2 text-xl font-medium transition-all duration-300 ${
                showAlways ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              selsheikhh04@gmail.com
            </p>
          </div>

          {/* Card 4 */}
          <div className="card group h-44 w-80 mx-auto rounded-2xl p-8 flex flex-col items-center justify-center text-center 
            shadow-lg hover:shadow-2xl hover:-translate-y-1 transform transition duration-300">
            <h2 className="text-2xl font-bold tracking-wide">Phone Number</h2>
            <p
              className={`mt-2 text-xl font-medium transition-all duration-300 ${
                showAlways ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              +20 1159363232
            </p>
          </div>

          {/* Card 5 */}
          <div className="card group h-44 w-80 mx-auto rounded-2xl p-8 flex flex-col items-center justify-center text-center 
            shadow-lg hover:shadow-2xl hover:-translate-y-1 transform transition duration-300">
            <h2 className="text-2xl font-bold tracking-wide">University &amp; Graduation</h2>
            <p
              className={`mt-2 text-xl font-medium transition-all duration-300 ${
                showAlways ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              GUC, Class of 2026
            </p>
          </div>
        </div>
      </section>
    </SidebarLayout>
  );
}
