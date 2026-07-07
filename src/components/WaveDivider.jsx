import React from 'react';

const WaveDivider = ({ type = 'bottom', fillColor = '#F4FBFF', className = '' }) => {
  if (type === 'top') {
    return (
      <div className={`relative w-full overflow-hidden leading-[0] z-10 ${className}`}>
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[60px] md:h-[90px]"
          style={{ fill: fillColor }}
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z" opacity=".25"></path>
          <path d="M0,0V15.81C13,36.92,276.4,45.06,472,12c225.7-38,380.8-2,509.2,15.6c118.5,16.3,210.8,4.7,218.8,3.6V0Z" opacity=".5"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c180-32,312-9.2,462,11.2C1032,66.11,1144,42,1200,34.43V0Z"></path>
        </svg>
      </div>
    );
  }

  // default bottom divider
  return (
    <div className={`relative w-full overflow-hidden leading-[0] z-10 ${className}`}>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="relative block w-full h-[60px] md:h-[90px] rotate-180"
        style={{ fill: fillColor }}
      >
        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z" opacity=".25"></path>
        <path d="M0,0V15.81C13,36.92,276.4,45.06,472,12c225.7-38,380.8-2,509.2,15.6c118.5,16.3,210.8,4.7,218.8,3.6V0Z" opacity=".5"></path>
        <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c180-32,312-9.2,462,11.2C1032,66.11,1144,42,1200,34.43V0Z"></path>
      </svg>
    </div>
  );
};

export default WaveDivider;
