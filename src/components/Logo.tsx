import React from 'react'
import { Scissors } from 'lucide-react'

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Icon: Scissors matching the new screenshot */}
      <Scissors size={36} className="text-white" strokeWidth={1.5} />
      
      <div className="flex flex-col relative">
        <span className="text-gray-400 text-[10px] tracking-[0.3em] ml-1 mb-1 font-sans">THE</span>
        <div className="flex items-end">
          <span className="text-white text-3xl font-serif tracking-widest leading-none">SALOON</span>
          <span className="text-red-600 text-4xl ml-2 font-bold transform translate-y-2 -rotate-12" style={{ fontFamily: 'sans-serif' }}>රඳී</span>
        </div>
      </div>
    </div>
  )
}
