import { createBrowserRouter, RouterProvider } from 'react-router'
import { ClipLoader } from 'react-spinners'
import { recipeLoader } from './loaders/recipeLoader.js'
import RecipePage from './pages/RecipePage.jsx'
import AddRecipePage from './pages/AddRecipePage.jsx'
import EditRecipePage from './pages/EditRecipePage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import RecipesPage from './pages/RecipesPage.jsx'
import HomePage from './pages/HomePage.jsx'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    hydrateFallbackElement: (
      <p role="status" className="contenedor flex items-center gap-3 py-12">
        <ClipLoader color="#b45332" size={22} aria-hidden="true" /> Cargando receta…
      </p>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'recipes', element: <RecipesPage /> },
      { path: 'recipes/:id', element: <RecipePage />, loader: recipeLoader, errorElement: <ErrorPage /> },
      { path: 'add-recipe', element: <AddRecipePage /> },
      { path: 'edit-recipe/:id', element: <EditRecipePage />, loader: recipeLoader, errorElement: <ErrorPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
