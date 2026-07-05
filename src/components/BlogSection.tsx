import Image from 'next/image'
import Divider from './Divider'

export default function BlogSection() {
  const blogs = [
    { 
      title: "Foil shaver versus clippers & trimmers", 
      image: "/blog_1.png", 
      date: "Oct 20, 2017", 
      category: "Barbers", 
      desc: "Are you a dedicated razor shaver? dude who hasn't really thought about trying a different.." 
    },
    { 
      title: "Men's hairstyles for all face shapes", 
      image: "/blog_2.png", 
      date: "Oct 15, 2017", 
      category: "Styles", 
      desc: "Most of the time, men don't know the haircuts that suit their face shape - but don't worry, we're here to.." 
    },
    { 
      title: "Basic tips for styling men's hair", 
      image: "/blog_3.png", 
      date: "Oct 25, 2017", 
      category: "Haircut", 
      desc: "The first tip is to choose a hairstyle that's realistic for your lifestyle, hair type, and general image.." 
    },
  ]

  return (
    <section className="py-24 bg-white text-center">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-[2.5rem] font-serif text-[#111] mb-4 font-normal">Our Blog Posts</h2>
        <p className="text-[#888] max-w-2xl mx-auto mb-8 font-serif italic">
          Duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat pariatur sint occaecat cupidatat non proident culpa.
        </p>
        
        {/* Divider */}
        <Divider />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-12">
          {blogs.map((b, i) => (
            <div key={i} className="flex flex-col group cursor-pointer">
              <div className="w-full h-64 overflow-hidden mb-6 relative">
                <Image 
                  src={b.image} 
                  alt={b.title} 
                  fill 
                  className="object-cover transform group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-[#888] mb-3 font-serif italic">
                <span>{b.date}</span>
                <span>/</span>
                <span className="text-[#b69d7b]">{b.category}</span>
              </div>
              <h3 className="text-xl font-serif text-[#111] mb-4 font-bold group-hover:text-[#b69d7b] transition-colors">{b.title}</h3>
              <p className="text-[#888] font-serif italic text-sm mb-4 leading-relaxed">{b.desc}</p>
              <span className="text-[#111] font-bold text-xs uppercase tracking-widest group-hover:text-[#b69d7b] transition-colors">Read More &raquo;</span>
            </div>
          ))}
        </div>

        <button className="border border-[#ccc] text-[#111] hover:border-[#111] px-10 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-colors">
          View More
        </button>
      </div>
    </section>
  )
}
