import React from 'react';

const FloatingWhatsApp = () => {
  const phoneNumber = '918807500321'; // WhatsApp link requires format without '+' or spaces
  const message = encodeURIComponent("Hello Laksh Automations, I am interested in your Automatic Water Level Controllers and smart water management systems. Please share more details.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full text-white shadow-[0_4px_16px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_24px_rgba(37,211,102,0.7)] transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Contact us on WhatsApp"
    >
      {/* Pulse Ripple Effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping group-hover:animate-none"></span>
      
      {/* SVG Icon */}
      <svg
        className="w-8 h-8 relative z-10"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.022-.079-.186-.23-.417-.347-.23-.117-1.363-.673-1.573-.749-.21-.077-.362-.117-.517.117-.156.233-.604.749-.74.904-.135.156-.271.175-.502.059-.23-.115-.972-.358-1.85-1.143-.683-.609-1.144-1.36-1.278-1.595-.134-.233-.014-.359.103-.475.105-.104.23-.271.347-.406.117-.135.156-.23.23-.383.078-.153.039-.287-.019-.406-.059-.117-.517-1.246-.708-1.705-.186-.451-.371-.39-.517-.397-.135-.007-.29-.007-.446-.007-.156 0-.411.059-.626.294-.216.233-.824.805-.824 1.962 0 1.157.844 2.274.962 2.429.117.156 1.662 2.538 4.027 3.551.562.24 1 .383 1.343.491.565.179 1.08.154 1.488.094.455-.067 1.363-.556 1.556-1.092.193-.536.193-.996.136-1.092zM12 2C6.477 2 2 6.477 2 12c0 2.01.59 3.88 1.61 5.46L2.1 21.9l4.64-1.35C8.24 21.46 10.06 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.73 0-3.35-.49-4.74-1.34l-.34-.2-2.83.82.84-2.76-.22-.35C3.83 14.89 3.3 13.5 3.3 12c0-4.8 3.9-8.7 8.7-8.7s8.7 3.9 8.7 8.7-3.9 8.7-8.7 8.7z" />
      </svg>

      {/* Popover Text on Hover */}
      <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-200 bg-slate-900 text-white text-xs font-semibold py-2 px-3 rounded shadow-lg whitespace-nowrap origin-right">
        Chat on WhatsApp
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
