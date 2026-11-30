import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import HomePage from './pages/HomePage.jsx'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'recipes', element: <h1 className="text-5xl">Recetas</h1> },
      { path: 'add-recipe', element: <h1 className="text-5xl">Publicar receta</h1> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
