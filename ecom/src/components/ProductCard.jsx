import React, { useState } from 'react'
import ProductDetailModal from './ProductDetailModal'
import AddProductModal from './AddProductModal'

function ProductCard({ product, user, onProductDeleted }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [showUpdateModal, setShowUpdateModal] = useState(false)
  const img = 'https://dummyimage.com/720x400'

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    setIsDeleting(true)
    try {
      const res = await fetch(`/api/Products/${product.id}?userId=${user.id}`, {
        method: 'DELETE',
        headers: {
          'accept': '*/*'
        }
      })

      if (!res.ok) {
        throw new Error('Failed to delete product')
      }

      onProductDeleted && onProductDeleted()
    } catch (error) {
      alert('Error deleting product: ' + error.message)
    } finally {
      setIsDeleting(false)
    }
  }
  return (
    <>
    <div className="p-4 md:w-1/3">
      <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
        <img className="lg:h-48 md:h-36 w-full object-cover object-center" src={img} alt={product?.name || 'product'} />
        <div className="p-6">
          <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">{product?.dealer ? `${product.dealer.firstName} ${product.dealer.lastName}` : 'Seller'}</h2>
          <h1 className="title-font text-lg font-medium text-gray-900 mb-3">{product?.name ?? 'Unnamed product'}</h1>
          <div className="flex items-center flex-wrap ">
            <div className="text-indigo-500 font-semibold">${product?.price ?? 0}</div>
            {user && user.role !== 'customer' && user.role !== 0 && (
              <>
                <button
                  onClick={() => setShowUpdateModal(true)}
                  className="ml-4 bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                >
                  Update
                </button>

                <button 
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="ml-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 disabled:bg-gray-400"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </>
            )}
            <button onClick={() => setShowDetail(true)} className="ml-auto text-indigo-500 inline-flex items-center md:mb-2 lg:mb-0">Details
              <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"></path>
                <path d="M12 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
    <ProductDetailModal
        product={product}
        user={user}
        open={showDetail}
        onClose={() => setShowDetail(false)}
    />
    <AddProductModal
      open={showUpdateModal}
      onClose={() => setShowUpdateModal(false)}
      userId={user?.id}
      isUpdate={true}
      initialData={product}
      productId={product?.id}
      onProductAdded={() => {
        onProductDeleted()
        setShowUpdateModal(false)
      }}
    />
    </>
  )
}
export default ProductCard