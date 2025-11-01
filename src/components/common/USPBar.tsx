import { USP_BENEFITS } from "@/constants/content"

export default function USPBar() {
  return (
    <section className="border-y border-black/10 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        {USP_BENEFITS.map((u) => (
          <div key={u.title} className="text-center">
            <div className="font-medium">{u.title}</div>
            <div className="text-black/60">{u.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}


