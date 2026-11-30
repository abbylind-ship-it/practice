import { FiArrowLeft } from 'react-icons/fi'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function ErrorPage() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <section role="alert" className="mx-auto max-w-xl rounded-2xl border border-borde bg-white p-7 sm:p-12">
      <h1 className="text-4xl">{notFound ? 'Receta no encontrada' : 'No pudimos cargar la receta'}</h1>
      <p className="mt-4 text-stone-700">
        {notFound ? 'La receta solicitada no está disponible. Puedes buscar otra en el recetario.' : 'Vuelve al recetario e inténtalo de nuevo.'}
      </p>
      <Link to="/recipes" className="boton boton-primario mt-6"><FiArrowLeft aria-hidden="true" /> Volver a recetas</Link>
    </section>
  )
}
