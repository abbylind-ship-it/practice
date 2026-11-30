import { useState } from 'react'
import { FiArrowLeft, FiClock, FiTrash2, FiUsers } from 'react-icons/fi'
import { Link, useLoaderData, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { deleteRecipe } from '../services/recipesApi.js'

export default function RecipePage() {
  const recipe = useLoaderData()
  const navigate = useNavigate()
  const [deleting, setDeleting] = useState(false)
  const { id, title, description, category, difficulty, prepTime, servings, ingredients, steps, author } = recipe

  async function removeRecipe() {
    if (deleting || !window.confirm(`¿Quieres eliminar «${title}»?`)) return

    setDeleting(true)
    try {
      await deleteRecipe(id)
      toast.success('Receta eliminada.')
      await navigate('/recipes', { replace: true })
    } catch (error) {
      toast.error(error.message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <article className="space-y-7">
      <Link to="/recipes" className="boton px-0 text-[#8f3d23] hover:underline"><FiArrowLeft aria-hidden="true" /> Volver a recetas</Link>
      <header className="rounded-2xl border border-borde bg-[#efe6d7] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="etiqueta">{category}</span>
          <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-[#773b26]">{difficulty}</span>
        </div>
        <h1 className="mt-5 text-4xl leading-tight tracking-tight wrap-anywhere sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed wrap-anywhere text-stone-700">{description}</p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-stone-700">
          <span className="flex items-center gap-2"><FiClock aria-hidden="true" /> {prepTime} min</span>
          <span className="flex items-center gap-2"><FiUsers aria-hidden="true" /> {servings} {servings === 1 ? 'porción' : 'porciones'}</span>
        </div>
      </header>

      <div className="grid items-start gap-5 md:grid-cols-[1fr_1.6fr]">
        <section className="min-w-0 rounded-xl border border-borde bg-[#edf0e7] p-6">
          <h2 className="text-3xl">Ingredientes</h2>
          <ul className="mt-3 divide-y divide-borde">
            {ingredients.map(({ name, quantity }, index) => (
              <li key={index} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 wrap-anywhere">
                <span>{name}</span><span className="font-semibold text-[#435039]">{quantity}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="min-w-0 rounded-xl border border-borde bg-white p-6">
          <h2 className="text-3xl">Preparación</h2>
          <ol className="mt-4 space-y-4">
            {steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3 leading-relaxed wrap-anywhere">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f6e8df] font-semibold text-[#773b26]">{index + 1}</span>
                <p className="min-w-0 pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="rounded-xl border border-borde bg-white p-6 wrap-anywhere">
        <h2 className="text-2xl">Sobre quien cocina</h2>
        <p className="mt-3 font-semibold">{author.name}</p>
        {author.bio && <p className="mt-1 text-stone-700">{author.bio}</p>}
        <a href={`mailto:${author.email}`} className="mt-1 inline-flex min-h-11 items-center font-medium text-[#8f3d23] underline">{author.email}</a>
      </section>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to={`/edit-recipe/${encodeURIComponent(id)}`} className="boton boton-secundario">Editar receta</Link>
        <button type="button" disabled={deleting} onClick={removeRecipe} className="boton boton-secundario">
          <FiTrash2 aria-hidden="true" /> {deleting ? 'Eliminando receta…' : 'Eliminar receta'}
        </button>
      </div>
    </article>
  )
}
