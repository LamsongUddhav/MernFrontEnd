import { ShoppingCart, Search, Package } from 'lucide-react'
import './Header.css'

function Header({ search, onSearchChange }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo">
            <Package size={28} />
          </div>
          <h1>ROBOTICS</h1>
        </div>

        <div className="search-bar">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search robotics products..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <button className="cart-button">
          <ShoppingCart size={24} />
        </button>
      </div>
    </header>
  )
}

export default Header