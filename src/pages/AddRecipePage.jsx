import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import RecipeForm from '../components/RecipeForm.jsx'
import { createRecipe } from '../services/recipesApi.js'

export default function AddRecipePage() {
  const navigate = useNavigate()

  async function publishRecipe(data) {
    const recipe = await createRecipe({
      ...data,
      createdAt: new Date().toISOString(),
      favorite: false,
    })
    toast.success('Receta publicada.')
    await navigate(`/recipes/${encodeURIComponent(recipe.id)}`)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <header>
        <h1 className="text-4xl tracking-tight sm:text-6xl">Publicar receta</h1>
        <p className="mt-3 text-stone-700">Comparte los ingredientes, la preparación y la historia de tu plato.</p>
      </header>
      <RecipeForm onSubmit={publishRecipe} />
    </div>
  )
}
