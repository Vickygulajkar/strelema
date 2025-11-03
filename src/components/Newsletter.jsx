import React from "react";
import rightTopRing from "/src/assets/Images/rightTopRing.png"
import leftTopRing from "/src/assets/Images/leftTopRing.png"
import stars from "/src/assets/Images/stars.png"

export default function Newsletter() {
  return (
    <section id="newsletter" className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-[36px] bg-[#F6F3FF] p-10 sm:p-14 text-center">
          {/* decorative rings */}
          <img src={leftTopRing} alt="" aria-hidden className="pointer-events-none select-none absolute -left-10 bottom-0 w-64 opacity-70" />
          <img src={rightTopRing} alt="" aria-hidden className="pointer-events-none select-none absolute -right-6 bottom-6 w-56 opacity-80" />
          {/* decorative stars at right-bottom */}
          <img src={stars} alt="" aria-hidden className="pointer-events-none select-none absolute right-2 bottom-2 w-20 opacity-80" />

          {/* telegram-style button */}
          <button
            type="button"
            aria-label="Send"
            className="absolute -top-5 right-4 z-10 h-12 w-12 rounded-full grid place-items-center text-white shadow-[0_10px_25px_rgba(98,70,234,0.35)] bg-gradient-to-br from-[#7C6EF6] to-[#6246EA] ring-6 ring-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="-rotate-12">
              <path d="M21 3 10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 3l-7 18-4-7-7-4 18-7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <h3 className="text-[22px] sm:text-2xl md:text-3xl font-bold text-[#5E6282]">
            Subscribe to get information, latest news and other
            <br className="hidden sm:block" /> interesting offers about Jadoo
          </h3>

          {/* form */}
          <form className="mt-8 flex flex-col sm:flex-row items-center gap-3 justify-center">
            <div className="flex items-center h-12 sm:h-14 w-full sm:w-[420px] rounded-full bg-white shadow-lg ring-1 ring-[#DEDFE2]/50">
              <span className="pl-4 pr-2 text-[#39425D]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 6h16a1 1 0 0 1 .8 1.6l-8 10a1 1 0 0 1-1.6 0l-8-10A1 1 0 0 1 4 6Z" stroke="#9A9EA6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 6 12 13 2 6" stroke="#9A9EA6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <input
                type="email"
                required
                placeholder="Your email"
                className="flex-1 h-full bg-transparent outline-none placeholder:text-[#9A9EA6] text-[#39425D] pr-4"
              />
            </div>
            <button
              className="h-12 sm:h-14 px-7 rounded-full text-white text-sm font-semibold shadow-md bg-gradient-to-r from-[#FF946D] to-[#FF7D68] hover:brightness-105 active:brightness-95"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
