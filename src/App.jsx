import { createBrowserRouter, RouterProvider } from 'react-router'
import { recipeLoader } from './loaders/recipeLoader.js'
import RecipePage from './pages/RecipePage.jsx'
import AddRecipePage from './pages/AddRecipePage.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import RecipesPage from './pages/RecipesPage.jsx'
import HomePage from './pages/HomePage.jsx'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'recipes', element: <RecipesPage /> },
      { path: 'recipes/:id', element: <RecipePage />, loader: recipeLoader },
      { path: 'add-recipe', element: <AddRecipePage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
