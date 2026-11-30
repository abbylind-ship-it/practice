import { useEffect, useState } from 'react'
import { FiBookOpen } from 'react-icons/fi'
import { ClipLoader } from 'react-spinners'
import { getRecipes, getRecentRecipes } from '../services/recipesApi.js'
import RecipeCard from './RecipeCard.jsx'

export default function RecipeListing({ isHome = false }) {
  const [listing, setListing] = useState({ loading: true, recipes: [], error: '' })

  useEffect(() => {
    const controller = new AbortController()

    async function loadRecipes() {
      try {
        const load = isHome ? getRecentRecipes : getRecipes
        const recipes = await load(controller.signal)
        if (!controller.signal.aborted) setListing({ loading: false, recipes, error: '' })
      } catch (error) {
        if (!controller.signal.aborted) {
          setListing({ loading: false, recipes: [], error: error.message })
        }
      }
    }

    loadRecipes()
    return () => controller.abort()
  }, [isHome])

  if (listing.loading) {
    return <div role="status" className="flex items-center gap-3 rounded-xl border border-borde bg-white p-6">
      <ClipLoader color="#b45332" size={22} aria-hidden="true" /> Cargando recetas…
    </div>
  }

  if (listing.error) {
    return <p role="alert" className="rounded-xl border border-[#e3baa6] bg-[#f7eae0] p-6 text-[#773b26]">{listing.error}</p>
  }

  if (!listing.recipes.length) {
    return <div className="rounded-xl border border-dashed border-oliva bg-white p-8">
      <FiBookOpen className="mb-3 text-[#435039]" aria-hidden="true" />
      <h3 className="text-2xl">Aún no hay recetas publicadas</h3>
      <p className="mt-2 text-stone-700">Las recetas aparecerán aquí cuando se publiquen.</p>
    </div>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {listing.recipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}
    </div>
  )
}
