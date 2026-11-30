import { FiArrowLeft } from 'react-icons/fi'
import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-borde bg-white p-7 sm:p-12">
      <p className="font-semibold text-[#8f3d23]">404</p>
      <h1 className="mt-3 text-4xl">Página no encontrada</h1>
      <p className="mt-4 text-stone-700">Revisa la dirección o vuelve al inicio para seguir explorando CookBook.</p>
      <Link to="/" className="boton boton-primario mt-6"><FiArrowLeft aria-hidden="true" /> Volver al inicio</Link>
    </section>
  )
}
