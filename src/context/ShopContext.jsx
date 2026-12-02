import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ShopContext = createContext(null)
const readStorage = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('shopsphere-cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('shopsphere-wishlist', []))

  useEffect(() => localStorage.setItem('shopsphere-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('shopsphere-wishlist', JSON.stringify(wishlist)), [wishlist])

  const addToCart = (product) => setCart(current => {
    const found = current.find(item => item.id === product.id)
    return found
      ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...product, quantity: 1 }]
  })
  const updateQuantity = (id, quantity) => setCart(current =>
    quantity < 1 ? current.filter(item => item.id !== id) :
      current.map(item => item.id === id ? { ...item, quantity } : item))
  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id))
  const toggleWishlist = (product) => setWishlist(current =>
    current.some(item => item.id === product.id)
      ? current.filter(item => item.id !== product.id)
      : [...current, product])
  const isWishlisted = (id) => wishlist.some(item => item.id === id)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = useMemo(() => ({
    cart, wishlist, cartCount, subtotal, addToCart, updateQuantity,
    removeFromCart, toggleWishlist, isWishlisted, clearCart: () => setCart([])
  }), [cart, wishlist, cartCount, subtotal])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export const useShop = () => {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used inside ShopProvider')
  return context
}