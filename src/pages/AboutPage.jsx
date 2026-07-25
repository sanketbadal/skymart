import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CartDrawer from '../components/CartDrawer';
import { ShieldCheck, Zap, Users, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const stats = [
    { value: '20K+', label: 'Products' },
    { value: '50K+', label: 'Happy Customers' },
    { value: '4.9', label: 'Avg. Rating' },
    { value: '99%', label: 'On-time Delivery' },
  ];

  const values = [
    {
      title: 'Trust',
      description: 'Every product is verified for quality and authenticity before listing.',
      icon: <ShieldCheck className="w-5 h-5 text-[#ccff00]" />,
    },
    {
      title: 'Speed',
      description: 'We obsess over delivery times so your orders arrive when promised.',
      icon: <Zap className="w-5 h-5 text-[#ccff00]" />,
    },
    {
      title: 'Community',
      description: 'Built around real customer feedback, not just business metrics.',
      icon: <Users className="w-5 h-5 text-[#ccff00]" />,
    },
    {
      title: 'Quality',
      description: 'We curate the best — no filler, no junk, just great products.',
      icon: <Award className="w-5 h-5 text-[#ccff00]" />,
    },
  ];

  const team = [
    { initial: 'A', name: 'Aryan Shah', role: 'Founder & CEO' },
    { initial: 'P', name: 'Priya Mehta', role: 'Head of Product' },
    { initial: 'R', name: 'Rohan Verma', role: 'Lead Engineer' },
    { initial: 'S', name: 'Sneha Kapoor', role: 'Design Director' },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans flex flex-col justify-between">
      <div>
        {/* NAVBAR */}
        <Navbar onOpenCart={() => setIsCartOpen(true)} />

        <main className="max-w-4xl mx-auto px-4 py-8 space-y-12">
          
          {/* HERO SECTION */}
          <div className="text-center space-y-4 max-w-2xl mx-auto pt-4">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              About <span className="text-[#ccff00]">SkyMart</span>
            </h1>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              SkyMart is a next-generation e-commerce platform built to make online shopping fast, fair, and enjoyable — for everyone.
            </p>
          </div>

          {/* STATS GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-2xl text-center space-y-1"
              >
                <div className="text-2xl sm:text-3xl font-black text-[#ccff00]">{stat.value}</div>
                <div className="text-xs text-neutral-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* OUR STORY */}
          <section className="border border-neutral-800 bg-neutral-900/30 p-6 sm:p-8 rounded-2xl space-y-4">
            <h2 className="text-xl font-bold text-white">Our Story</h2>
            <div className="space-y-3 text-sm text-neutral-400 leading-relaxed">
              <p>
                SkyMart started in 2023 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves: what if shopping online was actually enjoyable?
              </p>
              <p>
                Three years later, SkyMart serves over 50,000 customers across the country. We stock electronics, fashion, jewelry, and everyday essentials — all at prices that don't require a second mortgage.
              </p>
              <p>
                We're still the same team at heart: obsessed with speed, transparency, and making you feel good about every purchase you make here.
              </p>
            </div>
          </section>

          {/* WHAT WE STAND FOR */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-white">What We Stand For</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((item, index) => (
                <div 
                  key={index} 
                  className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-2xl space-y-2 hover:border-neutral-700 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <h3 className="text-base font-bold text-neutral-200">{item.title}</h3>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* MEET THE TEAM */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-white">Meet the Team</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {team.map((member, index) => (
                <div 
                  key={index} 
                  className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-2xl text-center space-y-3 hover:border-neutral-700 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-800 text-[#ccff00] font-bold text-lg flex items-center justify-center mx-auto border border-neutral-700">
                    {member.initial}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-neutral-200">{member.name}</div>
                    <div className="text-xs text-neutral-500 mt-0.5">{member.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CALL TO ACTION */}
          <section className="border border-neutral-800 bg-gradient-to-b from-neutral-900/80 to-neutral-950 p-8 rounded-2xl text-center space-y-4">
            <h2 className="text-2xl font-extrabold text-white">Ready to shop?</h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto">
              Explore thousands of products at unbeatable prices.
            </p>
            <Link 
              to="/products" 
              className="inline-flex items-center gap-2 bg-[#ccff00] text-black font-bold px-6 py-3 rounded-xl hover:bg-[#b8e600] transition-colors text-sm"
            >
              Browse Products <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

        </main>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-neutral-800 py-6 text-center text-xs text-neutral-500 mt-12">
        © 2026 SkyMart
      </footer>

      {/* CART DRAWER */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}