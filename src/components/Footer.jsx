import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Droplet, Phone, Globe, MapPin, Star, Heart, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#0F172A] text-slate-300 overflow-hidden pt-24 pb-8 z-20">
      {/* Animated SVG Wave at the Top */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-[0] h-[80px] -mt-[1px] rotate-180 z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-[200%] h-full fill-[#F4FBFF] animate-wave-slow"
        >
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" opacity=".25"></path>
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" opacity=".5"></path>
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-slate-800 pb-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <RouterLink to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(0,119,255,0.3)]">
                <Droplet className="w-6 h-6 text-white fill-white" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white block">
                  LAKSH
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] block -mt-1">
                  AUTOMATIONS
                </span>
              </div>
            </RouterLink>
            <p className="text-slate-400 text-sm leading-relaxed">
              India's trusted manufacturer of smart, automatic water level controllers and motor protection panels. Saving water and electricity since inception.
            </p>
            <div className="pt-2">
              <a
                href="https://g.page/r/CbxD8A_VgFrbEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold px-4 py-2 rounded-lg text-xs shadow-md transition-all duration-200"
              >
                <Star className="w-4 h-4 fill-slate-900" />
                Write Google Review
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-l-4 border-primary pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-primary transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-primary transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-primary transition-colors"
                >
                  Our Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('why-choose-us')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-primary transition-colors"
                >
                  Why Choose Us
                </button>
              </li>
            </ul>
          </div>

          {/* Applications */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-l-4 border-primary pl-3">
              Applications
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Residential & Villas</li>
              <li>Apartment Complexes</li>
              <li>Agriculture & Farmlands</li>
              <li>Hospitals & Hotels</li>
              <li>Industries & cooling towers</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-l-4 border-primary pl-3">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-slate-400 leading-relaxed">
                  Coimbatore,<br />Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+918807500321" className="hover:text-primary transition-colors">
                  +91 88075 00321
                </a>
              </li>
              
               <li className="flex items-center gap-3">
                <Facebook className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="https://www.facebook.com/saravanan.lakshmanan.148946?rdid=hkbqq2VvjvN0rlUE&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18x7mAD3qT%2F#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Facebook Lakshautomations
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Laksh Automations. All rights reserved. Developed by Least Action Company</p>
          <div className="flex items-center gap-1 mt-4 sm:mt-0">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>in India for global reliability</span>
          </div>
          <div className="mt-4 sm:mt-0 sm:pr-20">
            <RouterLink to="/admin/login" className="hover:text-slate-400 transition-colors">
              Admin Login
            </RouterLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
