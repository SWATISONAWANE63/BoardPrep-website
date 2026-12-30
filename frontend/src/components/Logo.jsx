import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2 text-xl font-extrabold">
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="size-9" />
      <span className={light ? 'text-white' : 'text-ink'}>
        Board<span className={light ? 'text-violet-300' : 'text-accent-600'}>Prep</span>
      </span>
    </Link>
  )
}
