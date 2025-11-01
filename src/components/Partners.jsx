import React from "react";

const brands = ["Expedia", "Jetstar", "Qantas", "Alitalia"];

export default function Partners() {
  return (
    <section className="py-12 bg-white">
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
        {brands.map((b) => (
          <div key={b} className="text-center text-gray-500 font-semibold tracking-wide">
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}
