import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="footer" id="about"><div className="container footer-inner">
    <div><Link to="/" className="brand footer-brand">shop<span>sphere</span><i>.</i></Link><p>Thoughtfully selected finds for everyday living.</p></div>
    <div className="footer-links"><Link to="/products">Shop all</Link><Link to="/wishlist">Wishlist</Link><Link to="/cart">Your cart</Link></div>
    <small>© {new Date().getFullYear()} ShopSphere. Demo storefront for learning.</small>
  </div></footer>
}