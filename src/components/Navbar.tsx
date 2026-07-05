"use client"

import Link from "next/link"
import Logo from "./Logo"
import { Clock, Phone, Search, ShoppingCart, LogIn, User } from "lucide-react"
import { useSession, signOut } from "next-auth/react"

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <header className="w-full absolute top-0 left-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#111] border-b border-gray-800 text-gray-400 text-xs py-3 px-8 flex justify-between items-center hidden md:flex">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-[#b69d7b]" />
            <span>Mon - Fri 9:00 - 17:00</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-[#b69d7b]" />
            <span>(04) 491 570 110</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {session ? (
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-white">
                <User size={14} className="text-[#b69d7b]" />
                {session.user?.name}
              </span>
              {session.user?.role === 'ADMIN' && (
                <Link href="/admin" className="hover:text-[#b69d7b] transition-colors">Admin Dashboard</Link>
              )}
              {session.user?.role === 'CUSTOMER' && (
                <Link href="/dashboard" className="hover:text-[#b69d7b] transition-colors">My Bookings</Link>
              )}
              <button onClick={() => signOut()} className="hover:text-red-400 transition-colors">Logout</button>
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-2 hover:text-[#b69d7b] transition-colors">
              <LogIn size={14} />
              <span>Login / Register</span>
            </Link>
          )}
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-transparent border-b border-white/10 px-8 py-5 flex justify-between items-center w-full">
        <Link href="/">
          <Logo />
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold tracking-wider text-white">
          <Link href="/" className="hover:text-[#b69d7b] transition-colors">HOME</Link>
          <Link href="/gallery" className="hover:text-[#b69d7b] transition-colors">GALLERY</Link>
          <Link href="/shop" className="hover:text-[#b69d7b] transition-colors">SHOP</Link>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-white hover:text-[#b69d7b] relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-2 bg-[#b69d7b] text-[#111] text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">2</span>
          </button>
          <button className="text-white hover:text-[#b69d7b]">
            <Search size={20} />
          </button>
          <Link href="/booking" className="border border-white text-white hover:bg-[#b69d7b] hover:border-[#b69d7b] hover:text-[#111] px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all">
            BOOK ONLINE
          </Link>
        </div>
      </nav>
    </header>
  )
}
