import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import AddToCartButton from '../components/AddToCartButton.jsx'
import { Loader, ErrorMessage } from '../components/Status.jsx'
import { formatPrice } from '../utils.js'

export default function ProductDetails() {
  const { id } = useParams()
  const { data: product, loading, error, retry } = useFetch(`/products/${encodeURIComponent(id)}`)

  if (loading) return <Loader />
  // The API sends an empty body for unknown ids, which fails to parse
  if (error || !product) {
    return (
      <>
        <ErrorMessage onRetry={retry} />
        <p className="status"><Link to="/">Back to products</Link></p>
      </>
    )
  }

  return (
    <>
      <Link to="/">Back to products</Link>
      <article className="details">
        <img src={product.image} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p className="rating">{product.category}, ★ {product.rating?.rate} ({product.rating?.count} reviews)</p>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <AddToCartButton product={product} />
        </div>
      </article>
    </>
  )
}
