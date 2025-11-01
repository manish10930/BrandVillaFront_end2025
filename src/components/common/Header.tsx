"use client"
import Link from "next/link"
import { useState } from "react"
import { NAV_ITEMS } from "@/constants/navigation"
import Button from "@/components/ui/Button"

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/10 backdrop-blur bg-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button
            className="sm:hidden p-2 rounded hover:bg-black/5"
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="i-lucide-menu size-5" />
          </button>
          <Link href="/" className="text-lg font-bold tracking-tight">
            brandVilla
          </Link>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          {NAV_ITEMS.map((item) => (
            <Link key={item.label} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" href="/search">Search</Button>
          <Button variant="ghost" href="/account">Account</Button>
          <Button href="/cart">Cart</Button>
        </div>
      </div>
      {open && (
        <div className="sm:hidden border-t border-black/10">
          <div className="px-4 py-3 flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}


