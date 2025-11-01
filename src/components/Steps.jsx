import React from "react";

const steps = [
  { title: "Choose Destination", desc: "Pick a place you love from our curated list.", icon: "📍" },
  { title: "Make Payment", desc: "Pay securely with your preferred method.", icon: "💳" },
  { title: "Reach Airport", desc: "Pack your bags and enjoy the trip.", icon: "🧳" },
];

export default function Steps() {
  return (
    <section id="steps" className="py-20">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold">Book Your Next Trip In 3 Easy Steps</h2>
          <div className="mt-8 space-y-6">
            {steps.map((s) => (
              <div key={s.title} className="flex items-start gap-4">
                <div className="text-2xl">{s.icon}</div>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-sm text-gray-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border p-6 shadow-sm">
          <div className="h-40 rounded-lg bg-gradient-to-br from-orange-100 to-pink-100" />
          <div className="mt-4">
            <p className="font-semibold">Trip to Greece</p>
            <p className="text-sm text-gray-600">14-29 June | by Robbin</p>
          </div>
        </div>
      </div>
    </section>
  );
}
