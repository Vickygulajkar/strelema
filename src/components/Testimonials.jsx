import React, { useMemo, useState } from "react";
import avatar from "../assets/Images/724351537059b05297b2de0c67e18d6509eef339.png";

export default function Testimonials() {
  const items = useMemo(() => ([
    {
      name: "Mike taylor",
      location: "Lahore, Pakistan",
      text: "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.",
      avatar,
    },
    {
      name: "Chris Thomas",
      location: "CEO of Red Button",
      text: "On the Windows talking painted posture yet its express parties use. Sure last upon he same as knew next.",
      avatar, // using same photo as placeholder; replace if you have a Chris image
    },
  ]), []);
  const [index, setIndex] = useState(0);
  const current = items[index];
  const next = items[(index + 1) % items.length];

  return (
    <section id="testimonials" className="py-20">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <p className="text-xs tracking-widest text-[#5E6282]">TESTIMONIALS</p>
          <h2
            className="mt-2 font-bold text-[40px] leading-[120%] text-[#14183E]"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            What People Say
            <br /> About Us.
          </h2>
          <div className="mt-8 flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${index === 0 ? 'bg-[#14183E]/80' : 'bg-gray-300'}`} />
            <span className={`h-2 w-2 rounded-full ${index === 1 ? 'bg-[#14183E]/80' : 'bg-gray-300'}`} />
            <span className="h-2 w-2 rounded-full bg-gray-300" />
          </div>
        </div>

        <div className="relative">
          {/* Background/next card */}
          <div className="absolute left-6 top-8 w-[85%] rounded-2xl bg-white shadow-[0_12px_35px_rgba(25,25,25,0.06)] p-6 translate-y-12" aria-hidden="true">
            <p className="text-sm text-[#5E6282] line-clamp-2">“{next.text}”</p>
            <div className="mt-4">
              <p className="font-medium text-[#14183E]">{next.name}</p>
              <p className="text-xs text-[#5E6282]">{next.location}</p>
            </div>
          </div>

          {/* Foreground/current card */}
          <div className="relative rounded-2xl bg-white shadow-[0_20px_50px_rgba(25,25,25,0.12)] p-6 transition-all">
            {/* floating avatar */}
            <div className="absolute -top-6 left-6 h-12 w-12 rounded-full overflow-hidden border-4 border-white shadow">
              <img src={current.avatar} alt="Reviewer avatar" className="h-full w-full object-cover" />
            </div>

            <p className="mt-2 text-[#5E6282]">“{current.text}”</p>

            <div className="mt-4">
              <p className="font-medium text-[#14183E]">{current.name}</p>
              <p className="text-xs text-[#5E6282]">{current.location}</p>
            </div>
          </div>

          {/* Arrow controls */}
          <div className="absolute -right-2 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
            <button
              aria-label="Previous review"
              className="p-1 text-[#BDBDD1] hover:text-[#8C8CA1] transition-colors"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 15l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              aria-label="Next review"
              className="p-1 text-[#14183E] hover:text-[#574b90] transition-colors"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
