import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Minus, Plus, Trash2 } from 'lucide-react'

const Cart = () => {
  const { state, dispatch } = useCart()

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })
  }

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id })
  }

  if (state.items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <Link to="/" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        {state.items.map((item) => (
          <div key={item.product.id} className="flex flex-col sm:flex-row items-center border-b py-4 last:border-b-0">
            <img src={item.product.image} alt={item.product.name} className="w-20 h-20 object-cover rounded mr-0 sm:mr-4 mb-2 sm:mb-0" />
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-lg font-semibold">{item.product.name}</h3>
              <p className="text-gray-600">${item.product.price}</p>
            </div>
            <div className="flex items-center space-x-2 mt-2 sm:mt-0">
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="p-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="p-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="ml-0 sm:ml-4 text-lg font-semibold mt-2 sm:mt-0">
              ${(item.product.price * item.quantity).toFixed(2)}
            </div>
            <button
              onClick={() => removeItem(item.product.id)}
              className="ml-0 sm:ml-4 mt-2 sm:mt-0 p-2 text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        ))}
        <div className="mt-6 pt-6 border-t">
          <div className="flex justify-between items-center text-xl font-bold">
            <span>Total: ${state.total.toFixed(2)}</span>
            <Link
              to="/checkout"
              className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart