import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import { SlidersHorizontal } from 'lucide-react'

export default function Products() {
  const [params] = useSearchParams()
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(10000)
  const filtered = useMemo(() => {
    let list = products.filter(p => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()) && p.price <= maxPrice)
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price)
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price)
    if (sort === 'rating') list = [...list].sort((a,b) => b.rating-a.rating)
    return list
  }, [category, query, sort, maxPrice])
  return <section className="container page-section">
    <div className="page-intro"><span className="eyebrow">THE SHOP</span><h1>Good things,<br/><em>all in one place.</em></h1><p>Explore our edit of everyday favorites.</p></div>
    <div className="shop-toolbar"><div className="category-pills">{categories.map(item => <button key={item} className={category===item?'pill active':'pill'} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="toolbar-controls"><input aria-label="Search products" placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div></div>
    <div className="filter-row"><span><SlidersHorizontal size={15}/> Showing {filtered.length} products</span><label>Max price: ₹{maxPrice.toLocaleString('en-IN')} <input type="range" min="500" max="10000" step="500" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/></label></div>
    {filtered.length ? <div className="product-grid">{filtered.map(product=><ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h3>No products found</h3><p>Try another search or adjust your filters.</p><button className="button button-dark" onClick={()=>{setCategory('All');setQuery('');setMaxPrice(10000)}}>Clear filters</button></div>}
  </section>
}