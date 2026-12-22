import { useCart } from '../context/CartContext.jsx'

export default function AddToCartButton({ product }) {
  const { items, addToCart } = useCart()
  const inCart = items.find((item) => item.id === product.id)
  return (
    <button className="button" onClick={() => addToCart(product)}>
      {inCart ? `Add another (${inCart.quantity} in cart)` : 'Add to cart'}
    </button>
  )
}
