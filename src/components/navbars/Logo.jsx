import { Link } from 'react-router-dom'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`no-underline font-logo leading-none text-left flex flex-col ${className}`}>
      <span style={{ color: '#d9571d' }}>Les</span>
      <span style={{ color: '#a41624' }}>Réponses</span>
      <span style={{ color: '#a41624' }}>Du Docteur !</span>
    </Link>
  )
}
