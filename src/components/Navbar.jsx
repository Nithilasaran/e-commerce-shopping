import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { count } = useCart()
  return (
    <header className="navbar">
      <nav className="container">
        <Link to="/" className="logo">Cartwell</Link>
        <div className="links">
          <NavLink to="/">Products</NavLink>
          <NavLink to="/cart">
            Cart <span className="badge" aria-label={`${count} items`}>{count}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
