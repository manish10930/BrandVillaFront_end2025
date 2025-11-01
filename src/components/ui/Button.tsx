import Link from "next/link"
import type { ComponentProps } from "react"

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost"
  href?: string
}

export default function Button({
  className = "",
  variant = "primary",
  href,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg text-sm font-medium h-11 px-6 transition-all duration-300 group relative overflow-hidden"
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: 
      "bg-primary text-white hover:bg-opacity-90 shadow-md shadow-primary/30 hover:shadow-lg hover:shadow-primary/40 active:scale-[0.98]",
    secondary: 
      "border border-primary/20 text-primary hover:bg-primary/5 hover:border-primary/30 active:scale-[0.98]",
    ghost: 
      "text-primary/80 hover:text-primary hover:bg-primary/5 active:scale-[0.98]"
  }
  const cls = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={cls}>
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
    )
  }
  return (
    <button className={cls} {...props}>
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  )
}


