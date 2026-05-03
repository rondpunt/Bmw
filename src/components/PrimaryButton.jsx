import React from 'react';

export default function PrimaryButton({ children, className = '', ...rest }) {
  return (
    <button
      type="button"
      {...rest}
      className={
        'w-full h-14 rounded-full bg-[#FF6B00] hover:bg-[#CC5500] ' +
        'active:scale-95 transition-transform duration-150 ' +
        'text-white font-inter font-semibold text-base ' +
        'shadow-btn disabled:opacity-60 ' +
        className
      }
    >
      {children}
    </button>
  );
}
