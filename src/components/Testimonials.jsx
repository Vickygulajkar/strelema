import React from "react";

const reviews = [
  { name: "Mike Taylor", location: "Lahore, Pakistan", text: "Travel.ly made planning my trip effortless and enjoyable." },
  { name: "Chris Thomas", location: "CEO of Red Button", text: "Great deals and fantastic support all the way through!" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold text-center">What People Say About Us.</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-xl border bg-white p-6 shadow-sm">
              <p className="text-gray-700">“{r.text}”</p>
              <div className="mt-4">
                <p className="font-semibold">{r.name}</p>
                <p className="text-sm text-gray-500">{r.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
