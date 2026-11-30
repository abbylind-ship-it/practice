import { FiSearch, FiX } from 'react-icons/fi'
import { categories, difficulties } from '../recipeOptions.js'

export default function RecipeFilters({ search, category, difficulty, onSearch, onCategory, onDifficulty, onClear }) {
  return (
    <section aria-label="Filtros de recetas" className="grid items-end gap-4 rounded-xl border border-borde bg-white p-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
      <div className="min-w-0 sm:col-span-2 lg:col-span-1">
        <label htmlFor="search" className="text-sm font-semibold">Buscar por título</label>
        <div className="relative">
          <FiSearch className="pointer-events-none absolute top-3.5 left-3.5 text-stone-600" aria-hidden="true" />
          <input id="search" type="search" className="campo pl-10" placeholder="Ej. cheesecake"
            value={search} onChange={event => onSearch(event.target.value)} />
        </div>
      </div>
      <div className="min-w-0">
        <label htmlFor="category-filter" className="text-sm font-semibold">Categoría</label>
        <select id="category-filter" className="campo" value={category} onChange={event => onCategory(event.target.value)}>
          <option>Todas</option>
          {categories.map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="min-w-0">
        <label htmlFor="difficulty-filter" className="text-sm font-semibold">Dificultad</label>
        <select id="difficulty-filter" className="campo" value={difficulty} onChange={event => onDifficulty(event.target.value)}>
          <option>Todas</option>
          {difficulties.map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
      <button type="button" className="boton boton-secundario sm:justify-self-start" onClick={onClear}>
        <FiX aria-hidden="true" /> Limpiar filtros
      </button>
    </section>
  )
}
