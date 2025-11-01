import React from "react";

export default function Footer() {
  return (
    <footer id="contact" className="mt-10 border-t bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="font-bold text-lg">Travello</p>
          <p className="mt-2 text-gray-600">Your trusted travel companion.</p>
        </div>
        <div>
          <p className="font-semibold">Company</p>
          <ul className="mt-2 space-y-2 text-gray-600">
            <li><a href="#services">Services</a></li>
            <li><a href="#destinations">Destinations</a></li>
            <li><a href="#steps">How it works</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <ul className="mt-2 space-y-2 text-gray-600">
            <li>hello@travello.com</li>
            <li>+91 90000 00000</li>
            <li>Pune, India</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Social</p>
          <div className="mt-2 flex gap-3 text-gray-600">
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} Travello. All rights reserved.</div>
    </footer>
  );
}
