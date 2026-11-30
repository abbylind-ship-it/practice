import { Outlet } from 'react-router'
import { ToastContainer } from 'react-toastify'
import Navbar from '../components/Navbar.jsx'

export default function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">Saltar al contenido</a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="contenedor flex-1 py-8 sm:py-12">
        <Outlet />
      </main>
      <footer className="border-t border-borde">
        <div className="contenedor py-6 font-serif text-stone-700">CookBook · Recetario casero</div>
      </footer>
      <ToastContainer position="bottom-right" ariaLabel="Notificaciones de CookBook" />
    </div>
  )
}
