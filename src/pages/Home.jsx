import { ArrowRight, ArrowUpRight, Leaf, Truck, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function Home() {
  return <>
    <section className="hero container">
      <div className="hero-copy"><span className="eyebrow">THE EVERYDAY EDIT · 2026</span><h1>Find the good<br/><em>in every day.</em></h1><p>Thoughtful essentials, considered details, and little things that make everyday living feel special.</p><Link to="/products" className="button button-dark">Explore the collection <ArrowUpRight size={17}/></Link><div className="hero-note"><span className="note-line"/> Curated for your everyday</div></div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=90" alt="Curated neutral fashion and lifestyle collection"/><div className="floating-note"><span>NEW SEASON</span><strong>Simple things.<br/>Better living.</strong></div></div>
    </section>
    <section className="container benefits"><div><Truck/><span><b>Free shipping</b><small>On orders over ₹1,999</small></span></div><div><ShieldCheck/><span><b>Secure checkout</b><small>A safe demo shopping flow</small></span></div><div><Leaf/><span><b>Thoughtfully picked</b><small>Everyday pieces, made to last</small></span></div></section>
    <section className="section container" id="collections"><div className="section-heading"><div><span className="eyebrow">A LITTLE BIT OF EVERYTHING</span><h2>Shop by category</h2></div><Link to="/products" className="text-link">View all <ArrowRight size={16}/></Link></div>
      <div className="category-grid">
        <Link to="/products?category=Fashion" className="category-tile tile-fashion"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85" alt="Fashion"/><span>Fashion <ArrowUpRight size={17}/></span></Link>
        <Link to="/products?category=Home" className="category-tile tile-home"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85" alt="Home"/><span>Home <ArrowUpRight size={17}/></span></Link>
        <Link to="/products?category=Electronics" className="category-tile tile-tech"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85" alt="Electronics"/><span>Electronics <ArrowUpRight size={17}/></span></Link>
      </div>
    </section>
    <section className="section container"><div className="section-heading"><div><span className="eyebrow">THE COMMUNITY FAVORITES</span><h2>Picked for you</h2><p className="muted">A few good things to get you started.</p></div><Link to="/products" className="text-link">Shop everything <ArrowRight size={16}/></Link></div><div className="product-grid">{products.slice(0,4).map(product => <ProductCard key={product.id} product={product}/>)}</div></section>
    <section className="quote-band"><div className="container quote-inner"><span className="eyebrow">A NOTE FROM US</span><h2>Less, but better.<br/><em>Always.</em></h2><p>We believe the best things aren't always the loudest. They're the pieces you reach for, day after day.</p><Link to="/products" className="button button-light">Find your favorites <ArrowRight size={17}/></Link></div></section>
  </>
}