import { FiArrowUpRight, FiCompass, FiEdit3 } from 'react-icons/fi'
import { Link } from 'react-router'
import Card from '../components/Card.jsx'
import Hero from '../components/Hero.jsx'
import RecipeListing from '../components/RecipeListing.jsx'

export default function HomePage() {
  return (
    <div className="space-y-10 sm:space-y-14">
      <Hero />
      <section aria-label="Formas de usar CookBook" className="grid gap-4 sm:grid-cols-2">
        <Card className="bg-[#f7eae0]">
          <FiEdit3 className="mb-3 size-5 text-[#8f3d23]" aria-hidden="true" />
          <h2 className="text-3xl">Para cocineros</h2>
          <p className="mt-2 text-stone-700">Comparte un plato que te gusta preparar y enseña cómo hacerlo paso a paso.</p>
          <Link to="/add-recipe" className="boton mt-3 px-0 text-[#8f3d23] hover:underline">Publicar una receta <FiArrowUpRight aria-hidden="true" /></Link>
        </Card>
        <Card className="bg-[#edf0e7]">
          <FiCompass className="mb-3 size-5 text-[#435039]" aria-hidden="true" />
          <h2 className="text-3xl">Para curiosos</h2>
          <p className="mt-2 text-stone-700">Encuentra ideas para el desayuno, la cena o el próximo antojo dulce.</p>
          <Link to="/recipes" className="boton mt-3 px-0 text-[#435039] hover:underline">Ir al recetario <FiArrowUpRight aria-hidden="true" /></Link>
        </Card>
      </section>
      <section aria-labelledby="recientes">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4">
          <h2 id="recientes" className="text-4xl tracking-tight">Recetas recientes</h2>
          <Link to="/recipes" className="boton px-0 text-[#8f3d23] hover:underline">Ver todas las recetas <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <RecipeListing isHome />
      </section>
    </div>
  )
}
