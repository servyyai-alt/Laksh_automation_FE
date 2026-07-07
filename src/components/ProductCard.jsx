import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const ProductCard = ({ product, onEnquire }) => {
  const { name, slug, category, features, image } = product;

  // Premium default SVG water-flow design illustration if no custom image is uploaded
  const DefaultProductIllustration = () => (
    <div className="w-full h-full bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
      <svg className="w-20 h-20 text-primary/45 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
      {/* Floating internal glowing circle */}
      <div className="absolute w-28 h-28 bg-secondary/20 rounded-full blur-2xl top-1/4 left-1/4 animate-pulse"></div>
      <div className="absolute w-20 h-20 bg-accent/30 rounded-full blur-xl bottom-1/4 right-1/4"></div>
      {/* Fluid organic wave lines */}
      <svg className="absolute bottom-0 w-full h-12 text-primary/10 fill-current opacity-80" viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 15c20-6 30 6 60 0s30-6 60 0v13H0V15z" />
      </svg>
    </div>
  );

  return (
    <div className="glass-card flex flex-col h-full rounded-2xl overflow-hidden border border-white/40 shadow-sm relative group ripple-container">
      {/* Subtle hover ripple overlay */}
      <div className="ripple-overlay"></div>

      {/* Product Image Area */}
      <div className="h-48 overflow-hidden relative border-b border-primary/5 bg-slate-100">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <DefaultProductIllustration />
        )}
        <span className="absolute top-3 left-3 bg-primary/95 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-sm z-10">
          {category}
        </span>
      </div>

      {/* Product Information */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-slate-800 font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors min-h-[44px] line-clamp-2">
          {name}
        </h3>

        {/* Feature List (first 3 items) */}
        <div className="space-y-2 mb-6 flex-grow">
          {features && features.slice(0, 3).map((feat, index) => (
            <div key={index} className="flex items-start gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 mt-auto">
          <Link
            to={`/product/${slug}`}
            className="flex items-center justify-center gap-1.5 border border-primary/20 text-primary hover:border-primary hover:bg-primary/5 font-semibold text-xs py-2.5 px-3 rounded-xl transition-all duration-200"
          >
            Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => onEnquire(name)}
            className="bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_12px_rgba(0,180,216,0.4)] text-white font-semibold text-xs py-2.5 px-3 rounded-xl transition-all duration-200 cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
