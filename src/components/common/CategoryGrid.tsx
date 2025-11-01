import Image from "next/image"
import Link from "next/link"
import { FEATURED_CATEGORIES } from "@/constants/content"

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
          Shop by Category
        </h2>
        <p className="text-black/70 max-w-2xl mx-auto">
          Discover our curated collections designed to elevate your style and express your unique personality.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {FEATURED_CATEGORIES.map((cat) => (
          <Link 
            key={cat.title} 
            href={cat.href} 
            className="group relative overflow-hidden rounded-2xl shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 transition-all duration-500"
          >
            <div className="aspect-[4/3] relative">
              <Image 
                src={cat.image} 
                alt={cat.title} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white w-full">
                  <h3 className="text-2xl font-bold mb-2">{cat.title}</h3>
                  <div className="h-1 w-16 bg-primary mb-3 transition-all group-hover:w-full" />
                  <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore our latest {cat.title.toLowerCase()} collection
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}


