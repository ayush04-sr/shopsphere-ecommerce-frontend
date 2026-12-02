import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Heart, ShoppingBag, Star } from 'lucide-react'
import { products } from '../data/products'
import { useShop } from '../context/ShopContext'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const { addToCart, toggleWishlist, isWishlisted } = useShop()
  if (!product) return <NotFound/>
  return <section className="container page-section"><Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to shop</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name}/></div><div className="detail-copy"><span className="eyebrow">{product.category} · {product.tag}</span><h1>{product.name}</h1><div className="detail-rating"><Star size={16} fill="currentColor"/> {product.rating} <span>· Customer favorite</span></div><div className="detail-price">₹{product.price.toLocaleString('en-IN')} {product.oldPrice && <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>}</div><p>{product.description}</p><p className="detail-meta">Color: <b>{product.color}</b></p><div className="detail-actions"><button className="button button-dark" onClick={()=>addToCart(product)}><ShoppingBag size={17}/> Add to bag</button><button className={`button button-outline ${isWishlisted(product.id)?'selected':''}`} onClick={()=>toggleWishlist(product)}><Heart size={17} fill={isWishlisted(product.id)?'currentColor':'none'}/> {isWishlisted(product.id)?'Saved':'Wishlist'}</button></div><div className="detail-perks"><span>✓ Free shipping over ₹1,999</span><span>✓ Easy 7-day returns</span><span>✓ Secure demo checkout</span></div></div></div></section>
}