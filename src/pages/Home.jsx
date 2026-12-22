import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import Filters from '../components/Filters.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { Loader, ErrorMessage } from '../components/Status.jsx'

export default function Home() {
  // Filters live in the URL, so they survive going to a product and back
  const [params, setParams] = useSearchParams()
  const search = params.get('search') ?? ''
  const category = params.get('category') ?? ''
  const sort = params.get('sort') ?? ''

  const path = category ? `/products/category/${encodeURIComponent(category)}` : '/products'
  const { data, loading, error, retry } = useFetch(path)
  const { data: categories } = useFetch('/products/categories')

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const visible = (data ?? []).filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()))
  if (sort) visible.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price))

  return (
    <>
      <h1>Find something good</h1>
      <Filters search={search} category={category} sort={sort}
        categories={categories ?? []} onChange={updateFilter} />
      {loading && <Loader />}
      {error && <ErrorMessage onRetry={retry} />}
      {data && visible.length === 0 && <p className="status">No products match. Try another search.</p>}
      <div className="grid">
        {visible.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </>
  )
}
