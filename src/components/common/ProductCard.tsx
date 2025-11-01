import Image from "next/image"
import Button from "@/components/ui/Button"
import type { Product } from "@/constants/content"

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group rounded-2xl overflow-hidden border border-primary/10 shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative aspect-square overflow-hidden">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        {product.badge && (
          <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-primary text-white text-xs px-3 py-1 shadow-md">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <Button variant="primary" className="w-full">Quick View</Button>
        </div>
      </div>
      <div className="p-4 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-primary/90 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <span className="text-sm font-medium text-secondary">
            ${product.price}
          </span>
        </div>
        <div className="mt-3">
          <Button variant="secondary" className="w-full">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}


