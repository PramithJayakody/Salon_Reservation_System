import Image from "next/image"

export default function BarbersSection() {
  const barbers = [
    {
      id: 1,
      name: "Kyle Frederick",
      role: "MASTER BARBER",
      image: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "José Carpio",
      role: "BEARD SPECIALIST",
      image: "https://images.unsplash.com/photo-1593019318978-577bb69ee2f3?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Michel Ibáñez",
      role: "HAIR STYLIST",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Adam Castellon",
      role: "SENIOR BARBER",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    },
  ]

  return (
    <section className="w-full bg-white py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-16 flex flex-col items-center">
          <h3 className="text-[#b69d7b] text-sm md:text-base font-serif italic mb-2 tracking-wide">
            Trendy Salon & Spa
          </h3>
          <h2 className="text-[#222222] text-4xl md:text-5xl font-serif mb-6">
            Our Barbers
          </h2>
          
          {/* Mustache Divider */}
          <div className="flex items-center justify-center gap-4 w-full max-w-[200px]">
            <div className="h-[1px] w-full bg-gray-300 relative before:content-[''] before:absolute before:top-[-2px] before:left-1/2 before:-translate-x-1/2 before:w-[4px] before:h-[4px] before:bg-[#b69d7b] before:rounded-full"></div>
            <div className="text-[#b69d7b] flex-shrink-0">
              <svg width="30" height="12" viewBox="0 0 30 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.9996 11.5546C13.435 11.5546 11.8906 10.7417 10.9822 9.4795C10.4285 8.71181 9.94073 7.6433 9.46747 6.60809C8.89998 5.36495 8.35824 4.18043 7.42065 4.18043C6.77708 4.18043 6.13621 4.79374 5.25052 5.64295C4.24921 6.60334 2.87116 7.92556 1.48839 7.92556C0.771962 7.92556 0.282862 7.3753 0.0818276 6.34751C-0.0890616 5.46724 -0.0152571 4.54271 0.289139 3.60627C1.29526 0.52841 3.99222 0 5.89709 0C7.22851 0 8.33719 0.44686 9.18667 1.32626C9.97235 2.13876 10.4705 3.32439 10.9419 4.4533C11.4552 5.67963 11.9545 6.87786 12.8394 7.61118C13.8829 8.47353 15.6599 8.64731 16.9205 7.82283C17.7556 7.27552 18.3241 6.0792 18.8687 4.93179C19.3879 3.8378 19.8841 2.79304 20.7302 2.01255C21.6025 1.20579 22.7563 0.772592 24.1508 0.772592C26.1105 0.772592 28.7905 1.30907 29.7423 4.40939C30.0185 5.31175 30.0763 6.1952 29.9197 7.03223C29.6974 8.21958 29.1302 8.69814 28.3155 8.69814C26.8396 8.69814 25.334 7.26252 24.2346 6.20857C23.2759 5.29177 22.5401 4.58784 21.7584 4.58784C20.7202 4.58784 20.1251 5.84594 19.5544 7.05141C19.0347 8.14811 18.4981 9.28489 17.8447 10.1554C16.944 11.3533 15.7001 11.5546 14.9996 11.5546Z" />
              </svg>
            </div>
            <div className="h-[1px] w-full bg-gray-300 relative before:content-[''] before:absolute before:top-[-2px] before:left-1/2 before:-translate-x-1/2 before:w-[4px] before:h-[4px] before:bg-[#b69d7b] before:rounded-full"></div>
          </div>
        </div>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full">
          {barbers.map((barber) => (
            <div key={barber.id} className="relative group overflow-hidden bg-black aspect-[3/4]">
              {/* Image */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover object-center opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center pointer-events-none">
                <h3 className="text-white text-xl font-serif mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {barber.name}
                </h3>
                <p className="text-[#b69d7b] text-xs font-bold tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {barber.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
