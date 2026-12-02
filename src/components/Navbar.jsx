import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useShop } from '../context/ShopContext'

export default function Navbar() {
  const { cartCount, wishlist } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <Link to="/" className="brand">shop<span>sphere</span><i>.</i></Link>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <a href="/#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="/#about" onClick={() => setMenuOpen(false)}>Our story</a>
        </nav>
        <div className="nav-actions">
          <Link to="/products" className="icon-button search-link" aria-label="Search products"><Search size={19}/></Link>
          <Link to="/wishlist" className="icon-button" aria-label="Wishlist"><Heart size={19}/><span className="count">{wishlist.length}</span></Link>
          <Link to="/cart" className="icon-button" aria-label="Shopping cart"><ShoppingBag size={19}/><span className="count">{cartCount}</span></Link>
        </div>
      </div>
    </header>
  )
}