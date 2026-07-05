import Image from 'next/image'
import Divider from './Divider'

export default function WorkingHoursSection() {
  const hours = [
    { day: "Sun", time: "10.00 am", to: "to", close: "5.00 am" }, // Assuming am is a typo in their screenshot, keeping it for accuracy
    { day: "Mon", time: "9.00 am", to: "to", close: "4.30 pm" },
    { day: "Tue", time: "10.00 am", to: "to", close: "5.30 pm" },
    { day: "Wed", time: "9.30 am", to: "to", close: "4.00 pm" },
    { day: "Thu", time: "10.00 am", to: "to", close: "5.00 pm" },
    { day: "Fri", time: "9.00 am", to: "to", close: "4.30 pm" },
  ]

  return (
    <section className="relative py-24 text-center text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/working_hours_bg.png" 
          alt="Working Hours Background" 
          fill 
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#111]/80 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <h2 className="text-[2.5rem] font-serif mb-4 font-normal">Working Hours</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-8 font-serif italic">
          Duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat pariatur sint occaecat cupidatat non proident culpa.
        </p>
        
        {/* Divider */}
        <Divider />

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border border-gray-600/50">
          {hours.map((h, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-8 border border-gray-600/50 hover:bg-white/5 transition-colors duration-300">
              <h3 className="text-2xl font-serif text-white mb-6">{h.day}</h3>
              <div className="flex flex-col gap-1 text-[0.8rem] text-gray-400">
                <span>{h.time}</span>
                <span className="italic">{h.to}</span>
                <span>{h.close}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
