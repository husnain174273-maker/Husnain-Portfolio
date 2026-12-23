import { useReveal } from '../hooks/useReveal'

export default function Reveal({ children, className = '', delay = 0 }) {
  const ref = useReveal()

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}
