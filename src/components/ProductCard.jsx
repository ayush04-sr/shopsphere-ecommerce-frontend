import { Heart, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

const money = value => `₹${value.toLocaleString('en-IN')}`

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop()
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/products/${product.id}`}><img src={product.image} alt={product.name} className="product-image" loading="lazy"/></Link>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`heart-button ${isWishlisted(product.id) ? 'active' : ''}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={18} fill={isWishlisted(product.id) ? 'currentColor' : 'none'}/></button>
      <button className="quick-add" onClick={() => addToCart(product)}><ShoppingBag size={16}/> Add to bag</button>
    </div>
    <div className="product-info">
      <div className="product-category">{product.category}</div>
      <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
      <div className="product-bottom"><div><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><span className="rating"><Star size={13} fill="currentColor"/> {product.rating}</span></div>
    </div>
  </article>
}