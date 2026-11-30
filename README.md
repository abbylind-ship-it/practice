# CookBook

CookBook es un recetario de cocina casera en español, desarrollado para una actividad académica del programa de Análisis y Desarrollo de Software (ADSO) del SENA. Permite explorar, publicar, editar y eliminar recetas. El catálogo inicial reúne nueve recetas de las cinco categorías y los tres niveles de dificultad.

## Tecnologías

React 19 con JavaScript y JSX, React Router 7, Vite, Tailwind CSS 4 con `@tailwindcss/vite`, JSON Server 1 beta, React Icons, React Toastify, React Spinners, ESLint y Git.

## Instalación y ejecución

Se necesita Node.js 20.19 o superior dentro de la rama 20, o Node.js 22.12 o superior. La verificación se realizó con Node.js 24.0.1. También se requiere npm y, para consultar el historial, Git.

Instala las versiones registradas en `package-lock.json` desde la raíz del proyecto.

```bash
npm ci
```

Abre dos terminales en la raíz. En la primera, inicia JSON Server en el puerto 5000.

```bash
npm run server
```

En la segunda, inicia Vite en el puerto 3000.

```bash
npm run dev
```

Abre `http://localhost:3000`. La API de JSON Server se puede consultar directamente en `http://localhost:5000/recipes`.

| Comando | Uso |
|---|---|
| `npm run lint` | Analizar el código con ESLint |
| `npm run build` | Compilar los archivos de producción en `dist/` |
| `npm run preview` | Revisar la compilación local en el puerto 4173 con JSON Server activo |

## Estructura

```text
.
├── db.json                   # Catálogo y persistencia local
├── screenshots/              # Capturas de Chrome
├── src/
│   ├── components/           # Interfaz reutilizable
│   ├── layouts/MainLayout.jsx
│   ├── loaders/recipeLoader.js
│   ├── pages/                # Vistas asociadas a rutas
│   ├── services/recipesApi.js
│   ├── recipeOptions.js      # Categorías y dificultades compartidas
│   ├── App.jsx               # Definición de rutas
│   ├── main.jsx               # Punto de entrada
│   └── index.css              # Tailwind y estilos compartidos
├── eslint.config.js
├── vite.config.js
├── package.json
└── package-lock.json
```

## Rutas

| Ruta | Vista |
|---|---|
| `/` | Portada y tres recetas recientes |
| `/recipes` | Listado general con buscador y filtros |
| `/recipes/:id` | Detalle y acciones de la receta |
| `/add-recipe` | Formulario de publicación |
| `/edit-recipe/:id` | Formulario de edición precargado |
| `*` | Página 404 |

## Requisitos funcionales

| Requisito | Funcionalidad | Estado |
|---|---|---|
| RF-01 | Layout, navegación SPA y notificaciones | Implementado |
| RF-02 | Portada, tarjetas informativas y recetas recientes | Implementado |
| RF-03 | Listado, tarjetas y estados de carga, error y vacío | Implementado |
| RF-04 | Detalle con ruta dinámica y loader | Implementado |
| RF-05 | Creación de recetas | Implementado |
| RF-06 | Edición y precarga del formulario | Implementado |
| RF-07 | Eliminación con confirmación | Implementado |
| RF-08 | Ruta 404 y errores de loader | Implementado |
| RF-09 | Diseño adaptable | Implementado |
| RF-10 | Búsqueda y filtros combinados | Implementado |
| RF-11 | Ingredientes y pasos dinámicos | Implementado |
| RF-12 | Favoritos persistentes | No implementado |
| RF-13 | Validación avanzada | No implementado |
| RF-14 | Paginación | No implementado |
| RT-01 a RT-06 | Retos adicionales de React 19 | No implementados |

## Arquitectura y decisiones

- **Rutas y datos.** `MainLayout` contiene la navegación, el `Outlet` y las notificaciones. El router se crea fuera de `App`. El detalle y la edición comparten un loader que consulta por identificador antes de renderizar y entrega sus datos mediante `useLoaderData`. Cada ruta configura su página de error.
- **Proxy y persistencia.** El navegador pide `/api/recipes` al mismo origen de Vite. El proxy reenvía la petición a `http://localhost:5000/recipes` y elimina `/api` con `rewrite`. JSON Server escribe en `db.json`. Vite ignora ese archivo en su observador para que guardar una receta no provoque una recarga del frontend.
- **Componentes reutilizables.** `Hero` acepta un título y un subtítulo. `Card` recibe contenido y clases para su fondo. `RecipeListing` sirve a la portada y al catálogo mediante `isHome`. `RecipeCard` administra la expansión de su propia descripción. `RecipeForm` recibe datos iniciales, una función de envío y el texto del botón.
- **Listado y filtros derivados.** `useEffect` carga el listado y cancela la petición al desmontar el componente. El estado almacena las recetas y los criterios. En cada render, `filter()` combina el título normalizado, la categoría y la dificultad con AND. El contador se calcula con la longitud de ambos arreglos y el catálogo vacío tiene un mensaje propio.
- **Campos dinámicos y guardado.** Cada fila recibe un UUID estable al crearse. El formulario usa spread, `map()` y `filter()` para actualizar el estado y mantiene al menos un ingrediente y un paso. Al enviar limpia los textos, convierte los números y elimina los UUID auxiliares del objeto. POST deja que JSON Server genere el identificador y PUT conserva `id`, `createdAt` y `favorite`.
- **Interfaz.** La paleta crema, terracota y oliva usa Georgia en los encabezados y la fuente del sistema en el texto. El hero se compone con iconos y CSS. Tailwind adapta las cuadrículas y agrupa los campos según el ancho.

## Problemas encontrados y soluciones

| Problema observado | Solución |
|---|---|
| El proyecto tenía React Router 8.5.3, mientras que el encargo requería la rama 7. | Se instaló React Router 7.18.7 y se actualizó el archivo de bloqueo. |
| La pantalla de Vite importaba un `App.css` ausente. | Se reemplazó la pantalla de ejemplo y se centralizaron los estilos en `src/index.css`. |
| ESLint marcó que se perdía la causa al envolver un error de red. | El servicio conserva el error original mediante la opción `cause` y muestra un mensaje breve en la interfaz. |
| Git detectó que la carpeta `.git` tenía un propietario diferente al de la cuenta de trabajo. | Se corrigió el propietario de esa carpeta dentro del proyecto. |

La versión instalada de JSON Server admite `_sort=-createdAt`. La portada aprovecha ese orden y toma los primeros tres registros con `slice(0, 3)`.

## Verificación

- `npm run lint` terminó con código 0 y sin diagnósticos.
- `npm run build` terminó con código 0 y generó `dist/`.
- En Chrome se verificaron navegación SPA, orden de las tres recetas recientes, listado, expansión de texto, filtros combinados, contador, limpieza de filtros, carga, error, catálogo vacío y rutas 404.
- También se comprobó el ciclo de una receta temporal de principio a fin, la precarga de filas al editar, la persistencia en `db.json`, la cancelación del borrado y la eliminación confirmada. El catálogo quedó con sus nueve recetas de inicio.
- Se comprobó el ancho de portada, listado, detalle y formulario a 360, 768 y 1280 px. Las 12 combinaciones quedaron sin desbordamiento horizontal. La revisión en navegadores distintos de Chrome y en dispositivos físicos queda pendiente.

## Capturas

Las capturas son de la aplicación en Chrome a 1280 px de ancho.

- [Página de inicio](screenshots/inicio.png)
- [Listado de recetas](screenshots/recetas.png)
- [Detalle de una receta](screenshots/detalle.png)
- [Formulario de publicación](screenshots/formulario.png)
