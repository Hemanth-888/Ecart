import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import { ArrowLeft, ShoppingCart } from 'lucide-react'

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>()
  const { dispatch } = useCart()

  const product = products.find(p => p.id === id)

  if (!product) {
    return <div className="text-center text-2xl">Product not found</div>
  }

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: product })
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Products
      </Link>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img src={product.image} alt={product.name} className="w-full h-96 object-cover" />
          </div>
          <div className="md:w-1/2 p-6">
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <div className="text-4xl font-bold text-green-600 mb-6">${product.price}</div>
            <button
              onClick={addToCart}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail