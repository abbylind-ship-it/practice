import { FiArrowLeft } from 'react-icons/fi'
import { Link, useLoaderData, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import RecipeForm from '../components/RecipeForm.jsx'
import { updateRecipe } from '../services/recipesApi.js'

export default function EditRecipePage() {
  const { id, createdAt, favorite, ...recipe } = useLoaderData()
  const navigate = useNavigate()
  const detailPath = `/recipes/${encodeURIComponent(id)}`

  async function saveRecipe(data) {
    await updateRecipe(id, { ...data, id, createdAt, favorite })
    toast.success('Cambios guardados.')
    await navigate(detailPath)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <Link to={detailPath} className="boton px-0 text-[#8f3d23] hover:underline"><FiArrowLeft aria-hidden="true" /> Volver a la receta</Link>
      <header>
        <h1 className="text-4xl tracking-tight sm:text-6xl">Editar receta</h1>
        <p className="mt-3 wrap-anywhere text-stone-700">{recipe.title}</p>
      </header>
      <RecipeForm key={id} recipe={recipe} onSubmit={saveRecipe} submitLabel="Guardar cambios" />
    </div>
  )
}
