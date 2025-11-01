import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-black/10 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        <div className="space-y-2">
          <h3 className="font-semibold">About</h3>
          <p className="text-black/60">
            brandVilla is your destination for modern essentials designed for everyday life.
          </p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Shop</h3>
          <ul className="space-y-1 text-black/70">
            <li><Link href="/shop/men">Men</Link></li>
            <li><Link href="/shop/women">Women</Link></li>
            <li><Link href="/shop/accessories">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Support</h3>
          <ul className="space-y-1 text-black/70">
            <li><Link href="/help/shipping">Shipping</Link></li>
            <li><Link href="/help/returns">Returns</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="py-4 text-center text-xs text-black/60">© {new Date().getFullYear()} brandVilla. All rights reserved.</div>
    </footer>
  )
}


