"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    })
    
    if (res.ok) {
      router.push("/login")
    } else {
      const data = await res.json()
      setError(data.error || "Registration failed")
    }
  }

  return (
    <main className="min-h-screen pt-32 pb-16 px-4 flex justify-center items-center">
      <div className="bg-[#1a1a1a] p-8 rounded-lg border border-gray-800 w-full max-w-md shadow-2xl">
        <h1 className="text-3xl font-serif text-white mb-6 text-center">Register</h1>
        {error && <div className="bg-red-900/50 text-red-200 p-3 rounded mb-4 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-[#111] border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-[#b69d7b]" required />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-[#111] border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-[#b69d7b]" required />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-[#111] border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-[#b69d7b]" required />
          </div>
          <button type="submit" className="bg-[#b69d7b] hover:bg-white text-[#111] font-bold py-3 px-8 rounded mt-4 transition-colors">
            CREATE ACCOUNT
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-400">
          Already have an account? <Link href="/login" className="text-[#b69d7b] hover:underline">Log in</Link>
        </div>
      </div>
    </main>
  )
}
