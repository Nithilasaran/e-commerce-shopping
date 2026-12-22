import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils.js'

export default function Cart() {
  const { items, count, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="status">
        <h1>Your cart is empty</h1>
        <Link to="/" className="button">Continue shopping</Link>
      </div>
    )
  }

  return (
    <>
      <h1>Your cart</h1>
      <ul className="cart-list">
        {items.map((item) => <CartItem key={item.id} item={item} />)}
      </ul>
      <p className="total">Total for {count} {count === 1 ? 'item' : 'items'}: <strong>{formatPrice(total)}</strong></p>
      <Link to="/">Continue shopping</Link>
    </>
  )
}
