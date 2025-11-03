import React from "react";
import weather from "/src/assets/Images/calculates-weater.png"
import redBg from "/src/assets/Images/red-bg.png"
import bestFlights from "/src/assets/Images/bestflight.png"
import localEvent from "/src/assets/Images/localEvent.png"
import Customization from "/src/assets/Images/customization.png"

const data = [
  {
    title: "Calculated Weather",
    desc: "Built Wicket longer admire do barton vanity itself do in it.",
    icon: weather
  },
  {
    title: "Best Flights",
    desc: "Engrossed listening. Park gate sell they west hard for the.",
    icon: bestFlights
  },
  {
    title: "Local Events",
    desc: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
    icon: localEvent
  },
  {
    title: "Customization",
    desc: "We deliver outsourced aviation services for military customers",
    icon: Customization
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 relative">
      <div className="mx-auto max-w-6xl px-6">
        <h3
          className="text-center text-[#5E6282] text-[18px] font-semibold mb-3 uppercase"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          CATEGORY
        </h3>
        <h2
          className="text-center font-bold text-[50px] text-[#14183E] leading-[64px] tracking-[0] capitalize"
          style={{ fontFamily: 'Volkhov, serif' }}
        >
          We Offer Best Services
        </h2>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {data.map((service, index) => (
            <div
              key={service.title}
              className={`relative rounded-[36px] p-8 pt-12 transition-shadow duration-300 text-center flex flex-col items-center group ${index === 1 ? 'bg-white shadow-xl' : 'bg-white hover:shadow-xl'
                }`}
            >
              {index === 1 && (
                <div className="absolute -bottom-12 -left-12 w-[120px] h-[120px] z-0 opacity-20">
                  <img src={redBg} alt="" className="w-full h-full object-contain" />
                </div>
              )}
              <div className="w-[92px] h-[78px] mb-6 relative z-10 flex items-center justify-center">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3
                className="mt-2 font-semibold text-[20px] text-[#1E1D4C] leading-[27px]"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {service.title}
              </h3>
              <p
                className="mt-4 text-[16px] leading-[26px] tracking-[0] px-4 text-center text-[#5E6282]"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}