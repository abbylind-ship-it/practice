import RecipeListing from '../components/RecipeListing.jsx'

export default function RecipesPage() {
  return (
    <div className="space-y-7">
      <header>
        <h1 className="text-5xl tracking-tight sm:text-6xl">Recetas</h1>
        <p className="mt-3 text-stone-700">Encuentra nuevas ideas para cocinar en casa.</p>
      </header>
      <RecipeListing />
    </div>
  )
}
