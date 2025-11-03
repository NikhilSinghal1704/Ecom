import React, { useState, useEffect } from 'react'
import ProductCard from './components/ProductCard.jsx'
import Header from './components/Header.jsx'
import LoginModal from './components/LoginModal.jsx'
import SignupModal from './components/SignupModal.jsx'

function App() {
  const [user, setUser] = useState(null)
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [productsError, setProductsError] = useState('')
  const [searchtext, setSearchtext] = useState('')

  // Login hook
  useEffect(() => {
    if (!user) setShowLogin(true)
  }, [user])

  const isCustomer = (u) => {
    if (!u) return false
    return u.role === 0 || String(u.role).toLowerCase() === 'customer'
  }

  // Product hook
  // useEffect(() => {
  //   async function fetchProducts() {
  //     if (!user) return;

  //     let endPoint = '/api/Products'
  //     if (!isCustomer(user)) {
  //         if (!user.id) {
  //             setProductsError('User ID not found')
  //             return;
  //         }
  //         endPoint = `/api/Products/my-products?userId=${user.id}`
  //     }

  //     setProductsError('')
  //     setLoadingProducts(true)
  //     try {
  //       const res = await fetch(endPoint)
  //       if (!res.ok) {
  //         const data = await res.json().catch(() => ({}))
  //         throw new Error(data?.message || res.statusText || 'Failed to fetch products')
  //       }
  //       const data = await res.json()
  //       setProducts(Array.isArray(data) ? data : [])
  //     } catch (ex) {
  //       setProductsError(ex.message || 'Network error')
  //       setProducts([])
  //     } finally {
  //       setLoadingProducts(false)
  //     }
  //   }

  //   fetchProducts()
  // }, [user])

  const handleLogin = (userObj) => {
    setUser(userObj)
    setShowLogin(false)
  }

  const handleSignup = (userObj) => {
    setUser(userObj)
    setShowSignup(false)
  }

  const logout = () => {
    setUser(null)
    setShowLogin(true)
  }

  const fetchProducts = async () => {
    if (!user) return;

    let endPoint = '/api/Products'
    if (!isCustomer(user)) {
      if (!user.id) {
        setProductsError('User ID not found')
        return;
      }
      endPoint = `/api/Products/my-products?userId=${user.id}`
    }

    setProductsError('')
    setLoadingProducts(true)
    try {
      const res = await fetch(endPoint)
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.message || res.statusText || 'Failed to fetch products')
      }
      const data = await res.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (ex) {
      setProductsError(ex.message || 'Network error')
      setProducts([])
    } finally {
      setLoadingProducts(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [user])

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchtext.toLowerCase()) || 
    (p.description && p.description.toLowerCase().includes(searchtext.toLowerCase()))
  );

  return (
    <>
      <Header 
        user={user} 
        onLogout={logout}
        onProductAdded={fetchProducts} />

      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-wrap -m-4">
            {loadingProducts && <div className="p-4">Loading products...</div>}
            {productsError && <div className="p-4 text-red-600">{productsError}</div>}
            {products && products.length > 0? products.map(p => <ProductCard key={p.id} product={p} user={user} onProductDeleted={fetchProducts} />): (
              <>
                <p>No Product Availbale</p>
              </>
            )}
            </div>
          </div>
        </section>

      <LoginModal
        open={showLogin}
        onClose={() => setShowLogin(false)}
        onLogin={handleLogin}
        openSignup={() => { setShowLogin(false); setShowSignup(true) }}
      />

      <SignupModal
        open={showSignup}
        onClose={() => setShowSignup(false)}
        onSignup={handleSignup}
        openLogin={() => { setShowSignup(false); setShowLogin(true) }}
      />
    </>
  )
}

export default App
