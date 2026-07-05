import Image from 'next/image'
import Divider from './Divider'

export default function ServicesSection() {
  const services = [
    { title: "Haircut Styles", image: "/service_haircut.png", desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore fugiat nulla." },
    { title: "Beard Trim", image: "/service_beard.png", desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore fugiat nulla." },
    { title: "Hot Shave", image: "/service_shave.png", desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore fugiat nulla." },
  ]

  return (
    <section className="py-24 bg-white text-center">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-[2.5rem] font-serif text-[#111] mb-4 font-normal">What We Do?</h2>
        <p className="text-[#888] max-w-2xl mx-auto mb-8 font-serif italic">
          Duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat pariatur sint occaecat cupidatat non proident culpa.
        </p>
        
        {/* Divider */}
        <Divider />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-[260px] h-[260px] rounded-full overflow-hidden mb-8 relative group">
                <Image 
                  src={s.image} 
                  alt={s.title} 
                  fill 
                  className="object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <h3 className="text-[1.3rem] font-serif text-[#111] mb-4 font-semibold">{s.title}</h3>
              <p className="text-[#888] font-serif italic text-[0.95rem] leading-relaxed max-w-[280px]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
