export const HERO_CONTENT = {
  eyebrow: "New Season",
  title: "Elevate Your Everyday Style",
  subtitle:
    "Discover curated pieces crafted for comfort and designed to stand out.",
  ctaPrimary: { label: "Shop Now", href: "/shop" },
  ctaSecondary: { label: "Explore New Arrivals", href: "/new" },
}

export type Product = {
  id: string
  name: string
  price: number
  image: string
  badge?: string
}

export const FEATURED_CATEGORIES: Array<{
  title: string
  image: string
  href: string
}> = [
  {
    title: "Men",
    image:
      "https://images.unsplash.com/photo-1520975922203-b728017f4f54?q=80&w=1600&auto=format&fit=crop",
    href: "/shop/men",
  },
  {
    title: "Women",
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1600&auto=format&fit=crop",
    href: "/shop/women",
  },
  {
    title: "Accessories",
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1600&auto=format&fit=crop",
    href: "/shop/accessories",
  },
]

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Classic Tee",
    price: 29,
    image:
      "https://images.unsplash.com/photo-1520974735194-7f4d1714e433?q=80&w=1200&auto=format&fit=crop",
    badge: "Bestseller",
  },
  {
    id: "p2",
    name: "Denim Jacket",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p3",
    name: "Leather Bag",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1526045478516-99145907023c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p4",
    name: "Running Shoes",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
  },
]

export const USP_BENEFITS = [
  { title: "Free Shipping", desc: "On orders over $50" },
  { title: "30-Day Returns", desc: "Shop with confidence" },
  { title: "24/7 Support", desc: "We’re here to help" },
]


