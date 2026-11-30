import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <h1 className="text-5xl">CookBook</h1> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
