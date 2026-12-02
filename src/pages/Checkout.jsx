import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { useShop } from '../context/ShopContext'

export default function Checkout() {
  const { cart, subtotal, clearCart } = useShop()
  const [placed, setPlaced] = useState(false)
  const navigate = useNavigate()
  if (!cart.length && !placed) return <section className="container empty-state page-section"><h1>Your bag is empty</h1><Link to="/products" className="button button-dark">Go shopping</Link></section>
  const submit = (event) => { event.preventDefault(); clearCart(); setPlaced(true) }
  if (placed) return <section className="container empty-state page-section"><CheckCircle2 size={48} className="success-icon"/><span className="eyebrow">ORDER CONFIRMED</span><h1>Thank you for your order!</h1><p>This is a demo checkout. No payment was collected and no real order was placed.</p><button className="button button-dark" onClick={()=>navigate('/products')}>Continue shopping</button></section>
  return <section className="container page-section checkout-wrap"><div><span className="eyebrow">ALMOST YOURS</span><h1>Checkout</h1><p className="muted">Demo checkout — no real payment details are requested.</p><form className="checkout-form" onSubmit={submit}><label>Full name<input required placeholder="Your name"/></label><label>Email address<input required type="email" placeholder="you@example.com"/></label><label>Delivery address<textarea required rows="3" placeholder="House number, street, city, PIN code"/></label><label>Phone number<input required type="tel" pattern="[0-9+ -]{8,15}" placeholder="Your contact number"/></label><button className="button button-dark full-button" type="submit">Place demo order</button></form></div><aside className="order-summary"><h2>Order summary</h2>{cart.map(item=><div key={item.id}><span>{item.name} × {item.quantity}</span><b>₹{(item.price*item.quantity).toLocaleString('en-IN')}</b></div>)}<div className="summary-total"><span>Total</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></div></aside></section>
}