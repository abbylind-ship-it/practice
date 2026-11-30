import { FiArrowUpRight } from 'react-icons/fi'
import { LuChefHat, LuCookingPot, LuUtensils } from 'react-icons/lu'
import { Link } from 'react-router'

export default function Hero({
  title = 'Recetas para volver a la mesa',
  subtitle = 'Explora platos de cocina casera y comparte esas recetas que siempre te piden repetir.',
}) {
  return (
    <section className="grid overflow-hidden rounded-2xl border border-borde bg-[#efe6d7] md:grid-cols-[1.25fr_1fr]">
      <div className="p-7 sm:p-12 lg:p-16">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#8f3d23]">Recetario de cocina casera</p>
        <h1 className="max-w-xl text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-5 max-w-md leading-relaxed text-stone-700 sm:text-lg">{subtitle}</p>
        <Link to="/recipes" className="boton boton-primario mt-7">Explorar recetas <FiArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div aria-hidden="true" className="relative flex min-h-52 items-center justify-center overflow-hidden border-t border-[#a94d31] bg-[#b45332] text-[#fff0d9] md:border-t-0 md:border-l">
        <div className="absolute inset-4 rounded-xl border border-[#fff0d9]/40" />
        <LuChefHat className="absolute top-[19%] left-[16%] size-9 -rotate-12 opacity-75 sm:size-12" strokeWidth={1} />
        <LuUtensils className="absolute right-[13%] bottom-[18%] size-9 rotate-12 opacity-75 sm:size-12" strokeWidth={1} />
        <div className="grid size-36 place-items-center rounded-full border border-[#fff0d9]/65 outline outline-offset-8 outline-[#fff0d9]/30 md:size-48 lg:size-60">
          <LuCookingPot className="size-20 md:size-28 lg:size-32" strokeWidth={1} />
        </div>
      </div>
    </section>
  )
}
