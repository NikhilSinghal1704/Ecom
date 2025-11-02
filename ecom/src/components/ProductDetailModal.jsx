import React, { useState, useEffect } from 'react'

export default function ProductDetailModal({ product, user, open, onClose }) {
  const [reviews, setReviews] = useState([])
  const [newReview, setNewReview] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open && product?.id) {
      fetchReviews()
    }
  }, [open, product?.id])

  async function fetchReviews() {
    try {
      const res = await fetch(`/api/Review/product/${product.id}`)
      if (!res.ok) throw new Error('Failed to fetch reviews')
      const data = await res.json()
      setReviews(data)
    } catch (ex) {
      setError('Error loading reviews: ' + ex.message)
    }
  }

  async function handleSubmitReview(e) {
    e.preventDefault()
    if (!user?.profileId) {
      setError('Must be logged in as a customer to review')
      return
    }
    
    setLoading(true)
    try {
      const res = await fetch('/api/Review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newReview,
          customerId: user.profileId,
          productId: product.id
        })
      })
      
      if (!res.ok) throw new Error('Failed to add review')
      
      setNewReview('')
      fetchReviews() // Refresh reviews list
    } catch (ex) {
      setError('Error posting review: ' + ex.message)
    } finally {
      setLoading(false)
    }
  }

  if (!open || !product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black bg-opacity-50">
      <div className="relative bg-white w-full max-w-4xl mx-4 rounded-lg">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-500 hover:text-gray-700">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <section className="text-gray-600 body-font overflow-hidden p-6">
          <div className="w-full">
            <div className="lg:w-4/5 mx-auto flex flex-wrap">
              <img alt={product.name} className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded" src={product.imageUrl || "https://dummyimage.com/400x400"} />
              <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                <h2 className="text-sm title-font text-gray-500 tracking-widest">Seller: {product.dealer?.firstName} {product.dealer?.lastName}</h2>
                <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">{product.name}</h1>
                
                <p className="leading-relaxed mt-4">{product.description}</p>
                
                <div className="flex mt-6 items-center pb-5 border-b-2 border-gray-100 mb-5">
                  <div className="flex ml-auto">
                    <span className="title-font font-medium text-2xl text-gray-900">${product.price}</span>
                  </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4">Reviews</h3>
                  {error && <p className="text-red-500 mb-4">{error}</p>}
                  
                  <div className="space-y-4 mb-6">
                    {reviews.map(review => (
                      <div key={review.id} className="border-b pb-3">
                        <p className="text-sm font-medium">{review.customer.firstName} {review.customer.lastName}</p>
                        <p className="text-gray-600">{review.content}</p>
                      </div>
                    ))}
                  </div>

                  {/* Add Review Form */}
                  {user?.role === 'customer' || user?.role === 0 ? (
                    <form onSubmit={handleSubmitReview} className="mt-4">
                      <textarea
                        value={newReview}
                        onChange={e => setNewReview(e.target.value)}
                        className="w-full p-2 border rounded"
                        rows="3"
                        placeholder="Write your review..."
                        required
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 disabled:opacity-50"
                      >
                        {loading ? 'Posting...' : 'Add Review'}
                      </button>
                    </form>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}