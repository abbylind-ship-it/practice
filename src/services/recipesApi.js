const API_URL = '/api/recipes'

async function request(path, errorMessage, options) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, options)
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('No se pudo conectar con el recetario. Inténtalo de nuevo.', { cause: error })
  }

  if (!response.ok) {
    const error = new Error(errorMessage)
    error.status = response.status
    throw error
  }

  if (options?.method === 'DELETE' || response.status === 204) return
  return response.json()
}

export function getRecipes(signal) {
  return request('', 'No se pudieron cargar las recetas.', { signal })
}

export async function getRecentRecipes(signal) {
  const recipes = await request('?_sort=-createdAt', 'No se pudieron cargar las recetas recientes.', { signal })
  return recipes.slice(0, 3)
}

export function getRecipe(id, signal) {
  return request(`/${encodeURIComponent(id)}`, 'No se pudo cargar la receta.', { signal })
}

function jsonOptions(method, recipe) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(recipe),
  }
}

export function createRecipe(recipe) {
  return request('', 'No se pudo publicar la receta.', jsonOptions('POST', recipe))
}

export function updateRecipe(id, recipe) {
  return request(`/${encodeURIComponent(id)}`, 'No se pudieron guardar los cambios.', jsonOptions('PUT', recipe))
}

export function deleteRecipe(id) {
  return request(`/${encodeURIComponent(id)}`, 'No se pudo eliminar la receta.', { method: 'DELETE' })
}
