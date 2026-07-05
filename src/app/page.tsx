import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ServicesSection from "@/components/ServicesSection"
import WorkingHoursSection from "@/components/WorkingHoursSection"
import BarbersSection from "@/components/BarbersSection"
import BlogSection from "@/components/BlogSection"

export default function Home() {
  return (
    <div className="w-full bg-[#111] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/hero_bg.png" 
            alt="Barber Shop Background"
            fill
            className="object-cover object-center opacity-30"
            priority
          />
          {/* Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-linear-to-t from-[#111] via-transparent to-[#111]/80"></div>
        </div>

        {/* Slider Arrows */}
        <button className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20 text-gray-500 hover:text-white transition-colors">
          <ChevronLeft size={48} strokeWidth={1} />
        </button>
        <button className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 text-gray-500 hover:text-white transition-colors">
          <ChevronRight size={48} strokeWidth={1} />
        </button>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl px-4 mt-20">
          <h1 className="font-serif text-5xl md:text-[5.5rem] leading-tight text-white mb-6 drop-shadow-lg">
            We Will Make You Stylish
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed drop-shadow">
            Preparing your money is a daunting challenge for today's investors and will give you a complete account of the system.
          </p>
          <button className="bg-[#b69d7b] hover:bg-[#c8ae8c] text-white font-bold py-3.5 px-10 rounded-full tracking-widest text-xs uppercase transition-all duration-300 shadow-[0_0_15px_rgba(182,157,123,0.2)]">
            READ MORE
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          <button className="w-2.5 h-2.5 rounded-full bg-white"></button>
          <button className="w-2.5 h-2.5 rounded-full bg-gray-500 hover:bg-gray-400"></button>
          <button className="w-2.5 h-2.5 rounded-full bg-gray-500 hover:bg-gray-400"></button>
        </div>
      </section>

      {/* New Sections */}
      <ServicesSection />
      <WorkingHoursSection />
      <BarbersSection />
      <BlogSection />
    </div>
  )
}
