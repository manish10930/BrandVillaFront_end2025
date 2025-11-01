import Button from "@/components/ui/Button"
import { HERO_CONTENT } from "@/constants/content"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 grid md:grid-cols-2 items-center gap-12">
        <div className="space-y-6 text-center md:text-left">
          <p className="text-sm uppercase tracking-widest text-primary/70 animate-pulse">
            {HERO_CONTENT.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight gradient-text">
            {HERO_CONTENT.title}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-black/70 leading-relaxed">
            {HERO_CONTENT.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button href={HERO_CONTENT.ctaPrimary.href} variant="primary" className="w-full sm:w-auto">
              {HERO_CONTENT.ctaPrimary.label}
            </Button>
            <Button href={HERO_CONTENT.ctaSecondary.href} variant="secondary" className="w-full sm:w-auto">
              {HERO_CONTENT.ctaSecondary.label}
            </Button>
          </div>
        </div>
        <div className="hidden md:block relative">
          <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl opacity-50 -z-10" />
          <div className="relative transform hover:scale-105 transition-transform duration-500 ease-out">
            <img 
              src="https://images.unsplash.com/photo-1523275324684-a4d18d4093fb?q=80&w=1600&auto=format&fit=crop" 
              alt="Fashion Collection" 
              className="rounded-2xl shadow-2xl shadow-primary/20 object-cover aspect-[4/3] w-full"
            />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_400px_at_50%_-80px,rgba(59,130,246,0.1),transparent)]" />
    </section>
  )
}


