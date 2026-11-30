import { useEffect, useState } from 'react'
import { FiBookOpen } from 'react-icons/fi'
import { ClipLoader } from 'react-spinners'
import { getRecipes, getRecentRecipes } from '../services/recipesApi.js'
import RecipeCard from './RecipeCard.jsx'
import RecipeFilters from './RecipeFilters.jsx'

export default function RecipeListing({ isHome = false }) {
  const [listing, setListing] = useState({ loading: true, recipes: [], error: '' })

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todas')
  const [difficulty, setDifficulty] = useState('Todas')

  function clearFilters() {
    setSearch('')
    setCategory('Todas')
    setDifficulty('Todas')
  }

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

  const { recipes } = listing
  const query = search.trim().toLowerCase()
  const filteredRecipes = isHome ? recipes : recipes.filter(recipe => {
    const matchesTitle = recipe.title.toLowerCase().includes(query)
    const matchesCategory = category === 'Todas' || recipe.category === category
    const matchesDifficulty = difficulty === 'Todas' || recipe.difficulty === difficulty
    return matchesTitle && matchesCategory && matchesDifficulty
  })

  return (
    <div className="space-y-4">
      {!isHome && (
        <>
          <RecipeFilters search={search} category={category} difficulty={difficulty}
            onSearch={setSearch} onCategory={setCategory} onDifficulty={setDifficulty} onClear={clearFilters} />
          <p role="status" className="text-sm font-medium text-stone-700">
            Mostrando {filteredRecipes.length} de {recipes.length} {recipes.length === 1 ? 'receta' : 'recetas'}
          </p>
        </>
      )}
      {filteredRecipes.length ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRecipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-oliva bg-white p-8">
          <FiBookOpen className="mb-3 text-[#435039]" aria-hidden="true" />
          <p className="font-serif text-2xl">{recipes.length ? 'Ninguna receta coincide' : 'Aún no hay recetas publicadas'}</p>
          <p className="mt-2 text-stone-700">
            {recipes.length ? 'Prueba con otro título o limpia los filtros.' : 'Las recetas aparecerán aquí cuando se publiquen.'}
          </p>
        </div>
      )}
    </div>
  )
}
