import React from "react";

export default function Newsletter() {
  return (
    <section id="newsletter" className="py-16">
      <div className="mx-auto max-w-3xl px-6 text-center rounded-2xl border bg-gradient-to-br from-purple-50 to-blue-50 p-10">
        <h3 className="text-2xl font-bold">Subscribe to get information, latest news and other offers</h3>
        <form className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <input
            type="email"
            required
            placeholder="Your email"
            className="h-11 w-full sm:w-80 rounded-md border px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="h-11 px-5 rounded-md bg-blue-600 text-white hover:bg-blue-700">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
