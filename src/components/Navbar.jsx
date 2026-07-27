import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">AccountingFirm</h1>

      <ul className="flex gap-8 text-gray-700 font-medium">
        <li>
          <Link to="/" className="hover:text-blue-600">Home</Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-blue-600">About</Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar