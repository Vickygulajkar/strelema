import React from "react";

const data = [
  { title: "Calculated Weather", desc: "Find the best time to travel with data-backed forecasts.", icon: "🌤️" },
  { title: "Best Flights", desc: "Compare and book flights at the lowest prices.", icon: "✈️" },
  { title: "Local Events", desc: "Discover events and activities wherever you go.", icon: "🎟️" },
  { title: "Customization", desc: "Tailor-made trips that match your style and budget.", icon: "🎯" },
];

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h3 className="text-center   mb-5 capitalize">CATEGORY</h3>
        <h2
          className="text-center font-bold text-[40px] text-[#14183E] leading-[100%] tracking-[0] capitalize"
          style={{ fontFamily: 'Volkhov, serif' }}
        >
          We Offer Best Services
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          {data.map((s) => (
            <div key={s.title} className="rounded-xl  bg-white p-6  hover:shadow-md transition text-center flex flex-col items-center">
              <div className="text-3xl">{s.icon}</div>
              <h3 className="mt-4 font-semibold text-[#5E6282]">{s.title}</h3>
              <p
                className="mt-2 text-[16px] leading-[26px] tracking-[0] max-w-[181px] text-center"
                style={{ color: '#5E6282', fontFamily: 'Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
