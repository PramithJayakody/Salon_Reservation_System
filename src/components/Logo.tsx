import React from 'react'

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Icon: Scissors and Comb simplified SVG */}
      <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 80 L80 40 M20 60 L60 20 M50 50 L10 10 M50 50 L90 90" stroke="#b69d7b" strokeWidth="4" strokeLinecap="round" />
        <circle cx="20" cy="80" r="8" stroke="#b69d7b" strokeWidth="4" />
        <circle cx="80" cy="20" r="8" stroke="#b69d7b" strokeWidth="4" />
        <path d="M10 40 L40 10 L45 15 L15 45 Z" fill="#b69d7b" />
        <path d="M15 45 L20 40 M20 40 L25 35 M25 35 L30 30" stroke="#111" strokeWidth="2" />
      </svg>
      
      <div className="flex flex-col">
        <span className="text-white text-2xl font-serif tracking-widest leading-none">BARBER SHOP</span>
        <span className="text-[#b69d7b] text-[8px] uppercase tracking-[0.2em] mt-1 font-sans font-semibold">Your complete hair solution since 1952</span>
      </div>
    </div>
  )
}
