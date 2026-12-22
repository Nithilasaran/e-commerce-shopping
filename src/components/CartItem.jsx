import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils.js'

export default function CartItem({ item }) {
  const { changeQuantity, removeItem } = useCart()
  return (
    <li className="cart-item">
      <img src={item.image} alt="" />
      <div>
        <Link to={`/product/${item.id}`}>{item.title}</Link>
        <p>{formatPrice(item.price)} each</p>
        <div className="quantity">
          <button onClick={() => changeQuantity(item.id, -1)} disabled={item.quantity === 1} aria-label="Decrease quantity">−</button>
          <span>{item.quantity}</span>
          <button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
          <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      </div>
      <strong>{formatPrice(item.price * item.quantity)}</strong>
    </li>
  )
}
