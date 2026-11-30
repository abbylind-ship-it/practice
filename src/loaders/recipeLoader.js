import { getRecipe } from '../services/recipesApi.js'

export async function recipeLoader({ params, request }) {
  try {
    return await getRecipe(params.id, request.signal)
  } catch (error) {
    if (error.status === 404) {
      throw new Response('No encontramos la receta solicitada.', { status: 404 })
    }
    throw error
  }
}
