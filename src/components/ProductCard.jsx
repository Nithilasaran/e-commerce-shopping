import { Link } from 'react-router-dom'
import AddToCartButton from './AddToCartButton.jsx'
import { formatPrice } from '../utils.js'

export default function ProductCard({ product }) {
  const { id, title, price, image, rating } = product
  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <img src={image} alt={title} loading="lazy" />
        <h2>{title}</h2>
      </Link>
      <p className="rating">★ {rating?.rate} ({rating?.count} reviews)</p>
      <p className="price">{formatPrice(price)}</p>
      <AddToCartButton product={product} />
    </article>
  )
}
