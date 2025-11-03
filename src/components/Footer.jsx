import React from "react";
import footerlogo from "/src/assets/Images/footerlogo.png"
import insta from "/src/assets/Images/insta.png"
import facebook from "/src/assets/Images/fb.png"
import twitter from "/src/assets/Images/twitter.png"
import googlePlay from "/src/assets/Images/Google Play.png"
import playStore from "/src/assets/Images/Play Store.png"

export default function Footer() {
  return (
    <footer id="contact" className="mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 grid-cols-2 md:grid-cols-5 items-start">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <img src={footerlogo} alt="Travello" className="h-10 mb-4" />
            <p className="mt-4 text-[13px] leading-relaxed text-[#5E6282] max-w-[200px]">Book your trip in minute, get full Control for much longer.</p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[21px] font-bold text-[#080809] mb-8">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">About</a></li>
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Careers</a></li>
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Mobile</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[21px] font-bold text-[#080809] mb-8">Contact</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Help/FAQ</a></li>
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Press</a></li>
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Affiliates</a></li>
            </ul>
          </div>

          {/* More */}
          <div>
            <h3 className="text-[21px] font-bold text-[#080809] mb-8">More</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Airlinefees</a></li>
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Airline</a></li>
              <li><a href="#" className="text-[18px] text-[#5E6282] hover:text-gray-900">Low fare tips</a></li>
            </ul>
          </div>

          {/* Social + Apps */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-6 mb-5">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src={facebook} alt="Facebook" className="h-11 w-11" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src={insta} alt="Instagram" className="h-11 w-11" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src={twitter} alt="Twitter" className="h-11 w-11" />
              </a>
            </div>
            <p className="text-[20px] font-medium text-[#5E6282] mb-4">Discover our app</p>
            <div className="flex flex-row gap-2">
              <a href="#" className="hover:opacity-90 transition-opacity">
                <img src={googlePlay} alt="Get it on Google Play" className="h-auto w-36" />
              </a>
              <a href="#" className="hover:opacity-90 transition-opacity">
                <img src={playStore} alt="Available on the App Store" className="h-auto w-36" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center text-sm text-[#5E6282]">
          All rights reserved@jadoo.co
        </div>
      </div>
    </footer>
  );
}