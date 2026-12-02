import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useShop } from '../context/ShopContext'

export default function Wishlist() {
  const { wishlist } = useShop()
  return <section className="container page-section"><div className="page-intro"><span className="eyebrow">SAVED FOR LATER</span><h1>Your wishlist.</h1><p>All the things you've had your eye on.</p></div>{wishlist.length ? <div className="product-grid">{wishlist.map(product=><ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><Heart size={34}/><h2>No favorites just yet</h2><p>Tap the heart on a product to save it here.</p><Link to="/products" className="button button-dark">Explore products</Link></div>}</section>
}