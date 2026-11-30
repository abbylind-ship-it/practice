import { FiBookOpen, FiPlus } from 'react-icons/fi'
import { Link, NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/recipes', label: 'Recetas' },
  { to: '/add-recipe', label: 'Publicar receta', icon: true },
]

export default function Navbar() {
  return (
    <header className="border-b border-borde bg-crema">
      <nav aria-label="Navegación principal" className="contenedor flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
        <Link to="/" className="flex min-h-11 items-center gap-2 font-serif text-3xl">
          <FiBookOpen className="text-terracota" aria-hidden="true" /> CookBook
        </Link>
        <div className="flex flex-wrap gap-1 sm:gap-3">
          {links.map(({ to, label, end, icon }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) =>
              `boton px-2.5 text-sm sm:px-4 ${isActive ? 'bg-[#f3e2d6] text-[#8f3d23]' : 'text-carbon hover:bg-[#f3e2d6]'}`
            }>
              {icon && <FiPlus aria-hidden="true" />}{label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
