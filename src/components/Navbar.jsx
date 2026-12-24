import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="sticky top-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-semibold tracking-[-0.02em] text-slate-900">
          Gunaratne
        </Link>
        <div className="flex items-center gap-6 md:gap-8 text-sm font-medium">
          <a href="/#apps" className="text-gray-700 hover:text-blue-600 transition">Apps</a>
          <Link
            to="/contact"
            className="bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-700 transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}
