import { useRef, useState } from 'react'
import { FiPlus, FiTrash2 } from 'react-icons/fi'
import { categories, difficulties } from '../recipeOptions.js'

function newIngredient(ingredient = {}) {
  return { key: crypto.randomUUID(), name: '', quantity: '', ...ingredient }
}

function newStep(text = '') {
  return { key: crypto.randomUUID(), text }
}

function initialForm(recipe) {
  return {
    title: recipe?.title ?? '',
    category: recipe?.category ?? '',
    difficulty: recipe?.difficulty ?? '',
    prepTime: recipe?.prepTime ?? '',
    servings: recipe?.servings ?? '',
    description: recipe?.description ?? '',
    ingredients: recipe?.ingredients?.length ? recipe.ingredients.map(newIngredient) : [newIngredient()],
    steps: recipe?.steps?.length ? recipe.steps.map(newStep) : [newStep()],
    author: {
      name: recipe?.author?.name ?? '',
      bio: recipe?.author?.bio ?? '',
      email: recipe?.author?.email ?? '',
    },
  }
}

function Field({ label, id, multiline = false, options, ...props }) {
  const controlProps = { id, className: 'campo', ...props }

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {options ? (
        <select {...controlProps}>
          <option value="">Selecciona una opción</option>
          {options.map(option => <option key={option}>{option}</option>)}
        </select>
      ) : multiline ? <textarea {...controlProps} rows={3} /> : <input {...controlProps} />}
    </div>
  )
}

export default function RecipeForm({ recipe, onSubmit, submitLabel = 'Publicar receta' }) {
  const [form, setForm] = useState(() => initialForm(recipe))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const submitting = useRef(false)

  function changeField(event) {
    const { id, value } = event.target
    setForm(previous => ({ ...previous, [id]: value }))
  }

  function changeAuthor(field, value) {
    setForm(previous => ({ ...previous, author: { ...previous.author, [field]: value } }))
  }

  function addRow(group, row) {
    setForm(previous => ({ ...previous, [group]: [...previous[group], row] }))
  }

  function changeRow(group, key, field, value) {
    setForm(previous => ({
      ...previous,
      [group]: previous[group].map(row => row.key === key ? { ...row, [field]: value } : row),
    }))
  }

  function removeRow(group, key) {
    setForm(previous => {
      if (previous[group].length === 1) return previous
      return { ...previous, [group]: previous[group].filter(row => row.key !== key) }
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return
    setError('')

    const data = {
      title: form.title.trim(),
      category: form.category,
      difficulty: form.difficulty,
      prepTime: Number(form.prepTime),
      servings: Number(form.servings),
      description: form.description.trim(),
      ingredients: form.ingredients.map(({ name, quantity }) => ({ name: name.trim(), quantity: quantity.trim() })),
      steps: form.steps.map(({ text }) => text.trim()),
      author: {
        name: form.author.name.trim(),
        bio: form.author.bio.trim(),
        email: form.author.email.trim(),
      },
    }

    if (!data.title || !data.description || !data.author.name ||
      data.ingredients.some(({ name, quantity }) => !name || !quantity) || data.steps.some(step => !step)) {
      setError('Completa los campos obligatorios con texto.')
      return
    }

    submitting.current = true
    setSaving(true)
    try {
      await onSubmit(data)
    } catch (submissionError) {
      setError(submissionError.message)
    } finally {
      submitting.current = false
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset disabled={saving} className="min-w-0 space-y-6 rounded-xl border border-borde bg-white p-5 sm:p-8">
        <legend className="px-2 font-serif text-2xl">Datos de la receta</legend>
        <Field id="title" label="Título" required value={form.title} onChange={changeField} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="category" label="Categoría" options={categories} required value={form.category} onChange={changeField} />
          <Field id="difficulty" label="Dificultad" options={difficulties} required value={form.difficulty} onChange={changeField} />
          <Field id="prepTime" label="Tiempo de preparación (minutos)" type="number" min={1} step={1} required value={form.prepTime} onChange={changeField} />
          <Field id="servings" label="Porciones" type="number" min={1} max={20} step={1} required value={form.servings} onChange={changeField} />
        </div>
        <Field id="description" label="Descripción" multiline required value={form.description} onChange={changeField} />
      </fieldset>

      <fieldset disabled={saving} className="min-w-0 space-y-4 rounded-xl border border-borde bg-white p-5 sm:p-8">
        <legend className="px-2 font-serif text-2xl">Ingredientes</legend>
        {form.ingredients.map(({ key, name, quantity }, index) => (
          <div key={key} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 rounded-lg bg-crema p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]">
            <div className="col-span-2 sm:col-span-1">
              <Field id={`ingrediente-${key}`} label={`Ingrediente ${index + 1}`} required value={name}
                onChange={event => changeRow('ingredients', key, 'name', event.target.value)} />
            </div>
            <Field id={`cantidad-${key}`} label={`Cantidad ${index + 1}`} required value={quantity}
              onChange={event => changeRow('ingredients', key, 'quantity', event.target.value)} />
            <button type="button" className="boton boton-secundario px-3" aria-label={`Eliminar ingrediente ${index + 1}`}
              disabled={form.ingredients.length === 1} onClick={() => removeRow('ingredients', key)}>
              <FiTrash2 aria-hidden="true" />
            </button>
          </div>
        ))}
        <button type="button" className="boton boton-secundario" onClick={() => addRow('ingredients', newIngredient())}>
          <FiPlus aria-hidden="true" /> Agregar ingrediente
        </button>
      </fieldset>

      <fieldset disabled={saving} className="min-w-0 space-y-4 rounded-xl border border-borde bg-white p-5 sm:p-8">
        <legend className="px-2 font-serif text-2xl">Preparación</legend>
        {form.steps.map(({ key, text }, index) => (
          <div key={key} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 rounded-lg bg-crema p-3">
            <Field id={`paso-${key}`} label={`Paso ${index + 1}`} multiline required value={text}
              onChange={event => changeRow('steps', key, 'text', event.target.value)} />
            <button type="button" className="boton boton-secundario px-3" aria-label={`Eliminar paso ${index + 1}`}
              disabled={form.steps.length === 1} onClick={() => removeRow('steps', key)}>
              <FiTrash2 aria-hidden="true" />
            </button>
          </div>
        ))}
        <button type="button" className="boton boton-secundario" onClick={() => addRow('steps', newStep())}>
          <FiPlus aria-hidden="true" /> Agregar paso
        </button>
      </fieldset>

      <fieldset disabled={saving} className="min-w-0 space-y-4 rounded-xl border border-borde bg-white p-5 sm:p-8">
        <legend className="px-2 font-serif text-2xl">Autoría</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="author-name" label="Nombre del autor" required value={form.author.name} onChange={event => changeAuthor('name', event.target.value)} />
          <Field id="author-email" label="Correo electrónico" type="email" required value={form.author.email} onChange={event => changeAuthor('email', event.target.value)} />
        </div>
        <Field id="author-bio" label="Biografía (opcional)" multiline value={form.author.bio} onChange={event => changeAuthor('bio', event.target.value)} />
      </fieldset>

      {error && <p role="alert" className="rounded-lg border border-[#e3baa6] bg-[#f7eae0] p-4 text-[#773b26]">{error}</p>}
      <button type="submit" disabled={saving} className="boton boton-primario w-full sm:w-auto">
        {saving ? 'Guardando receta…' : submitLabel}
      </button>
    </form>
  )
}
