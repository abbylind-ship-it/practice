export default function Card({ children, className = 'bg-white' }) {
  return <article className={`rounded-xl border border-borde p-6 ${className}`}>{children}</article>
}
