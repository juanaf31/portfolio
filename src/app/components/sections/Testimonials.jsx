"use client";
import React from "react";
import { TextGenerateEffect } from "../ui/TextGenerateEffect";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    color: "from-purple-500 to-pink-500",
    quote: "Juan's attention to detail and ability to translate complex requirements into elegant solutions is exceptional. Working with him was a game-changer for our project.",
  },
  {
    name: "Michael Chen",
    role: "CTO at StartupHub",
    color: "from-blue-500 to-cyan-500",
    quote: "An outstanding developer who consistently delivers high-quality work. His expertise in React and modern web technologies helped us launch our product ahead of schedule.",
  },
  {
    name: "Emily Rodriguez",
    role: "Design Lead at CreativeLab",
    color: "from-orange-500 to-red-500",
    quote: "Juan bridges the gap between design and development perfectly. He brings designs to life while suggesting improvements that enhance user experience.",
  },
  {
    name: "David Park",
    role: "CEO at InnovateTech",
    color: "from-emerald-500 to-teal-500",
    quote: "Professional, reliable, and incredibly skilled. Juan's contributions were instrumental in scaling our platform to handle millions of users.",
  },
];

function Testimonials() {
  return (
    <div className="min-h-screen px-4 py-20" id="testimonials">
      <div className="mb-12">
        <TextGenerateEffect
          words="What people say about working with me"
          className="text-center text-[40px] md:text-4xl lg:text-5xl"
          effectStartIdx={7}
        />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
        {testimonials.map((testimonial, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="group relative p-8 rounded-3xl border border-slate-800/50 bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-sm hover:border-slate-600/50 transition-all duration-500 overflow-hidden"
          >
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-5`} />
            </div>

            {/* Decorative quote mark */}
            <div className="absolute -top-2 -right-2 text-8xl font-serif text-slate-800/30 group-hover:text-slate-700/40 transition-colors duration-500">
              &quot;
            </div>

            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-xl shadow-lg ring-2 ring-slate-800 group-hover:ring-slate-600 transition-all duration-300`}>
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg group-hover:text-slate-100 transition-colors">
                    {testimonial.name}
                  </h3>
                  <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-2 top-0 text-3xl font-serif text-slate-600/50">&quot;</div>
                <p className="text-slate-300 leading-relaxed pl-6 group-hover:text-slate-200 transition-colors">
                  {testimonial.quote}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className={`mt-6 h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${testimonial.color} rounded-full`} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
