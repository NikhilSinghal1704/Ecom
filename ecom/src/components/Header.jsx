import React, { useState } from 'react'
import AddProductModal from './AddProductModal'

function Header ({ user, onLogout, onProductAdded }) {
  const [showAddProduct, setShowAddProduct] = useState(false)
  return (
    <header className="text-gray-600 body-font">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          </svg>
          {user? (<span className="ml-3 text-xl">Welcome {user.username} to Nik Shop</span>) : (<span className="ml-3 text-xl">Nik Shop</span>)}
        </a>
        <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
          {user && user.role !== 'customer' && user.role !== 0 && (
            <button 
              onClick={() => setShowAddProduct(true)}
              className="inline-flex items-center bg-indigo-500 text-white border-0 py-2 px-4 focus:outline-none hover:bg-indigo-600 rounded text-base mt-4 md:mt-0 mr-4"
            >
              Add Product
            </button>
          )}
        </nav>
        <button onClick={() => onLogout && onLogout()} className="inline-flex items-center bg-gray-100 border-0 py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0">Logout
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-4 h-4 ml-1" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>

      <AddProductModal
        open={showAddProduct}
        onClose={() => setShowAddProduct(false)}
        userId={user?.id}
        onProductAdded={onProductAdded}
      />
    </header>
  )
};
export default Header;