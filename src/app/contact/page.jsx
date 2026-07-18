"use client";

import { useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);

    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-[#fcfcfc] dark:bg-zinc-950 min-h-screen px-6 md:px-10 py-20 text-black dark:text-white transition-colors duration-300">
      
      {/* Heading Section */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span className="text-xs font-semibold tracking-widest text-amber-600 dark:text-amber-400 uppercase">
          Get In Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2 mb-4">
          We'd love to hear <span className="text-amber-600 dark:text-amber-400 font-light">from you</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto text-sm md:text-base">
          Have questions about our modern decor or need assistance? Drop us a message below.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto items-start">
        
        {/* Contact Info (Spans 2 columns) */}
        <div className="lg:col-span-2 flex flex-col gap-8 lg:pr-8 lg:sticky lg:top-28">
          
          <div className="flex items-start gap-5 p-4 rounded-2xl bg-white dark:bg-zinc-900/50 border border-gray-100 dark:border-zinc-900 shadow-sm">
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Address</h3>
              <p className="text-base font-medium mt-0.5 text-gray-800 dark:text-zinc-200">Shahkot, Pakistan</p>
            </div>
          </div>

          <div className="flex items-start gap-5 p-4 rounded-2xl bg-white dark:bg-zinc-900/50 border border-gray-100 dark:border-zinc-900 shadow-sm">
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Email Us</h3>
              <a href="mailto:iram768@gmail.com" className="text-base font-medium mt-0.5 text-gray-800 dark:text-zinc-200 hover:text-amber-600 dark:hover:text-amber-400 transition">
                iram768@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-5 p-4 rounded-2xl bg-white dark:bg-zinc-900/50 border border-gray-100 dark:border-zinc-900 shadow-sm">
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Call Us</h3>
              <a href="tel:+923433213945" className="text-base font-medium mt-0.5 text-gray-800 dark:text-zinc-200 hover:text-amber-600 dark:hover:text-amber-400 transition">
                +92 343 3213945
              </a>
            </div>
          </div>

        </div>

        {/* Form Container (Spans 3 columns) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 bg-white dark:bg-zinc-900 p-8 md:p-10 rounded-3xl shadow-xl shadow-zinc-200/50 dark:shadow-none border border-gray-100 dark:border-zinc-800/80"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="text-xs font-semibold tracking-wider uppercase text-gray-500 dark:text-zinc-400">Your Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full mt-2 p-3.5 bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700/60 rounded-xl outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:ring-4 focus:ring-amber-500/5 transition-all text-sm placeholder:text-gray-400 dark:placeholder:text-zinc-600"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold tracking-wider uppercase text-gray-500 dark:text-zinc-400">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                className="w-full mt-2 p-3.5 bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700/60 rounded-xl outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:ring-4 focus:ring-amber-500/5 transition-all text-sm placeholder:text-gray-400 dark:placeholder:text-zinc-600"
                required
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="text-xs font-semibold tracking-wider uppercase text-gray-500 dark:text-zinc-400">Your Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about your project or inquiry..."
              className="w-full mt-2 p-3.5 bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700/60 rounded-xl outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:ring-4 focus:ring-amber-500/5 transition-all text-sm resize-none placeholder:text-gray-400 dark:placeholder:text-zinc-600"
              required
            />
          </div>

          <button className="w-full bg-amber-600 dark:bg-amber-400 text-white dark:text-zinc-950 py-4 rounded-xl hover:bg-amber-700 dark:hover:bg-amber-300 active:scale-[0.99] transition-all font-semibold flex items-center justify-center gap-2 shadow-lg shadow-amber-600/10 dark:shadow-none text-sm tracking-wide">
            <Send className="w-4 h-4" />
            Send Message
          </button>
        </form>

      </div>
    </div>
  );
}