import Logo from './Logo'
import Image from 'next/image'

export default function Footer() {
  const latestPosts = [
    { title: "Essential barbering tips you need to know before you start", date: "Nov 09, 2017", image: "/blog_1.png" },
    { title: "What are the 360 waves? and how you can get them", date: "Oct 30, 2017", image: "/blog_2.png" },
    { title: "Discover what is the best haircut for your face shape?", date: "Oct 19, 2017", image: "/blog_3.png" },
  ]

  return (
    <footer className="bg-[#1a1a1a] text-gray-400 pt-20 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* About */}
        <div>
          <div className="mb-6 transform scale-75 origin-left">
            <Logo />
          </div>
          <p className="text-sm leading-relaxed mb-8">
            Proin gravida nibh vel velit auctor aliquet aenean lorem quis. bindum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit.
          </p>
          <div className="flex flex-col gap-2 text-sm text-white">
            <div className="flex justify-between border-b border-gray-800 pb-2">
              <span>Monday - Friday</span>
              <span>9.00 - 17.00</span>
            </div>
            <div className="flex justify-between border-b border-gray-800 pb-2">
              <span>Saturday</span>
              <span>9.00 - 15.00</span>
            </div>
            <div className="flex justify-between pb-2">
              <span>Sunday</span>
              <span>9.00 - 13.00</span>
            </div>
          </div>
        </div>

        {/* Latest Posts */}
        <div>
          <h3 className="text-white font-serif text-xl mb-8">Latest Posts</h3>
          <div className="flex flex-col gap-6">
            {latestPosts.map((post, i) => (
              <div key={i} className="flex gap-4 group cursor-pointer">
                <div className="w-16 h-16 relative flex-shrink-0">
                  <Image src={post.image} alt={post.title} fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-gray-300 text-sm group-hover:text-[#b69d7b] transition-colors line-clamp-2 mb-1">{post.title}</h4>
                  <span className="text-xs text-gray-500 italic font-serif">{post.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Get In Touch */}
        <div>
          <h3 className="text-white font-serif text-xl mb-8">Get In Touch</h3>
          <div className="flex flex-col gap-6 text-sm mb-8">
            <div className="flex gap-4">
              <span className="text-[#b69d7b]">📍</span>
              <p>1220 Petersham town, Wardll St New South Wales Australia PA 6550.</p>
            </div>
            <div className="flex gap-4">
              <span className="text-[#b69d7b]">📞</span>
              <p>+94 77 297 7918</p>
            </div>
            <div className="flex gap-4">
              <span className="text-[#b69d7b]">✉️</span>
              <p>contact@thesaloon.com</p>
            </div>
          </div>
          
          <div className="flex">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-white text-gray-900 px-4 py-3 text-xs w-full focus:outline-hidden"
            />
            <button className="bg-[#b69d7b] hover:bg-[#c8ae8c] text-white px-6 py-3 text-xs font-bold tracking-widest transition-colors">
              SUBSCRIBE
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-gray-800 pt-8 flex justify-between items-center text-xs">
        <p>&copy; {new Date().getFullYear()}, All Rights Reserved.</p>
        <div className="flex gap-4 text-gray-500">
          <span className="hover:text-white cursor-pointer">Twitter</span>
          <span className="hover:text-white cursor-pointer">Facebook</span>
          <span className="hover:text-white cursor-pointer">LinkedIn</span>
          <span className="hover:text-white cursor-pointer">Instagram</span>
        </div>
      </div>
    </footer>
  )
}
