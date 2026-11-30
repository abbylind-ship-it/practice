import { useState } from 'react'
import { FiArrowUpRight, FiClock } from 'react-icons/fi'
import { Link } from 'react-router'
import Card from './Card.jsx'

export default function RecipeCard({ recipe }) {
  const [expanded, setExpanded] = useState(false)
  const { id, title, category, difficulty, prepTime, description } = recipe
  const isLong = description.length > 100
  const descriptionId = `descripcion-${id}`

  return (
    <Card className="flex min-w-0 flex-col items-start bg-white transition-colors hover:border-oliva">
      <span className="etiqueta">{category}</span>
      <h3 className="mt-4 text-2xl leading-tight wrap-anywhere">{title}</h3>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-stone-700">
        <span className="inline-flex items-center gap-1.5"><FiClock aria-hidden="true" /> {prepTime} min</span>
        <span className="rounded-full bg-[#f6e8df] px-2.5 py-0.5 font-medium text-[#773b26]">{difficulty}</span>
      </div>
      <p id={descriptionId} className="mt-4 leading-relaxed wrap-anywhere text-stone-700">
        {isLong && !expanded ? `${description.slice(0, 100).trimEnd()}…` : description}
      </p>
      {isLong && (
        <button type="button" aria-expanded={expanded} aria-controls={descriptionId}
          className="min-h-11 text-sm font-semibold text-[#8f3d23] hover:underline" onClick={() => setExpanded(value => !value)}>
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      )}
      <div className="mt-auto w-full pt-4">
        <Link to={`/recipes/${encodeURIComponent(id)}`} aria-label={`Ver receta: ${title}`}
          className="flex min-h-11 items-end justify-between gap-2 border-t border-borde pt-3 pb-1 font-semibold text-[#8f3d23] hover:underline">
          Ver receta <FiArrowUpRight className="mb-1 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  )
}
