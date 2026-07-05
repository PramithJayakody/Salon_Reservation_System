import Divider from './Divider'

export default function PricingSection() {
  const prices = [
    { title: "Haircut", price: "$20.00", desc: "Our stylist consults & delivers you a precision haircut." },
    { title: "Moustache Trim", price: "$10.00", desc: "Select & Change your hair color for new experience." },
    { title: "Beard Trim", price: "$15.00", desc: "Keep your beard clean and sharp with an awesome style." },
    { title: "Hair Wash", price: "$6.00", desc: "Relax and have a hot towel for cleaning your face." },
    { title: "Hair Color", price: "$18.00", desc: "Select & Change your hair color for new experience." },
    { title: "Face Mask", price: "$12.00", desc: "Our stylist consults & delivers you a precision haircut." },
    { title: "Men's Facial", price: "$25.00", desc: "Relax and have a hot towel for cleaning your face." },
    { title: "Line Up", price: "$13.00", desc: "Keep your beard clean and sharp with an awesome style." },
  ]

  return (
    <section className="py-24 bg-white text-center">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-[2.5rem] font-serif text-[#111] mb-4 font-normal">Our Pricing</h2>
        <p className="text-[#888] max-w-2xl mx-auto mb-8 font-serif italic">
          Duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat pariatur sint occaecat cupidatat non proident culpa.
        </p>
        
        {/* Divider */}
        <Divider />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12 text-left">
          {prices.map((p, i) => (
            <div key={i} className="flex flex-col">
              <div className="flex items-baseline mb-2">
                <h3 className="text-lg font-serif text-[#111] font-bold whitespace-nowrap">{p.title}</h3>
                <div className="flex-1 mx-4 border-b border-dashed border-[#ccc] relative top-[-6px]"></div>
                <span className="text-lg font-serif text-[#b69d7b] font-bold whitespace-nowrap">{p.price}</span>
              </div>
              <p className="text-[#888] font-serif italic text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
