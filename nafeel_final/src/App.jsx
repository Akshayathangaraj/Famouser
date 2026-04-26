import { useState, useEffect } from 'react'
import './App.css'
import './Navbar.css'

import Home from './Home'
import AuthPage from './AuthPage'
import Dashboard from './Dashboard'
import Explore from './Explore'
import StoreMenu from './StoreMenu'
import Cart from './Cart'
import Payment from './Payment'
import Orders from './Orders'
import Rewards from './Rewards'
import Vendor from './Vendor'
import VendorAuth from './VendorAuth'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isLoginMode, setIsLoginMode] = useState(true)
  const [user, setUser] = useState(null)

  // ✅ NEW: MODE SYSTEM
  const [mode, setMode] = useState("user")

  const [selectedStore, setSelectedStore] = useState(null)
  const [userCarts, setUserCarts] = useState({})
  const [checkoutTotal, setCheckoutTotal] = useState(0)
  const [orderSuccess, setOrderSuccess] = useState(false)

  const isVendorLoggedIn = !!localStorage.getItem("vendorToken")

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) setUser(JSON.parse(savedUser))

    const savedStore = localStorage.getItem("selectedStore")
    if (savedStore) setSelectedStore(JSON.parse(savedStore))
  }, [])

  const getUserCart = () => {
    if (!user || !selectedStore) return {}
    return userCarts[user.email]?.[selectedStore._id] || {}
  }

  const getUserCartCount = () => {
    return Object.values(getUserCart()).reduce(
      (sum, item) => sum + item.quantity,
      0
    )
  }

  const showHomePage = () => {
    setMode("user")
    setCurrentPage('home')
  }

  const showAuthPage = (loginMode) => {
    setMode("user")
    setCurrentPage('auth')
    setIsLoginMode(loginMode)
  }

  const showDashboard = (userData) => {
    setMode("user")
    setUser(userData)
    localStorage.setItem("user", JSON.stringify(userData))
    setCurrentPage('dashboard')
  }

  const showExplore = () => {
    setMode("user")
    setCurrentPage('explore')
  }

  const showOrders = () => {
    setMode("user")
    user ? setCurrentPage('orders') : showAuthPage(true)
  }

  const showRewards = () => {
    setMode("user")
    user ? setCurrentPage('rewards') : showAuthPage(true)
  }

  // ✅ FIXED VENDOR NAVIGATION
  const showVendor = () => {
    setMode("vendor")
    const token = localStorage.getItem("vendorToken")
    setCurrentPage(token ? "vendor-dashboard" : "vendor-auth")
  }

  const showStoreMenu = (store) => {
    setSelectedStore(store)
    localStorage.setItem("selectedStore", JSON.stringify(store))
    setCurrentPage('store-menu')
  }

  const handleAddToCart = (item) => {
    if (!user || !selectedStore) return

    const userKey = user.email

    setUserCarts((prev) => {
      const newCarts = { ...prev }

      if (!newCarts[userKey]) newCarts[userKey] = {}
      if (!newCarts[userKey][selectedStore._id])
        newCarts[userKey][selectedStore._id] = {}

      const itemId = item._id

      if (!newCarts[userKey][selectedStore._id][itemId]) {
        newCarts[userKey][selectedStore._id][itemId] = {
          ...item,
          quantity: 0,
        }
      }

      newCarts[userKey][selectedStore._id][itemId].quantity += 1

      return newCarts
    })
  }

  const handleRemoveFromCart = (itemId) => {
    const userKey = user.email

    setUserCarts((prev) => {
      const newCarts = { ...prev }

      if (!newCarts[userKey] || !newCarts[userKey][selectedStore._id]) {
        return prev
      }

      delete newCarts[userKey][selectedStore._id][itemId]
      return newCarts
    })
  }

  const handleUpdateQuantity = (itemId, quantity) => {
    const userKey = user.email

    setUserCarts((prev) => {
      const newCarts = { ...prev }

      if (!newCarts[userKey] || !newCarts[userKey][selectedStore._id]) {
        return prev
      }

      if (quantity <= 0) {
        delete newCarts[userKey][selectedStore._id][itemId]
      } else {
        newCarts[userKey][selectedStore._id][itemId].quantity = quantity
      }

      return newCarts
    })
  }

  const handleViewCart = () => {
    if (!user) {
      showAuthPage(true)
      return
    }

    if (!selectedStore) {
      alert("Please select a store first")
      return
    }

    setCurrentPage('cart')
  }

  const handleCheckout = (total, store) => {
    if (!store) {
      alert("No store selected")
      return
    }

    setSelectedStore(store)
    setCheckoutTotal(total)
    setCurrentPage("payment")
  }

  const handlePaymentSuccess = () => {
    const userKey = user.email

    setUserCarts((prev) => {
      const newCarts = { ...prev }
      newCarts[userKey][selectedStore._id] = {}
      return newCarts
    })

    setOrderSuccess(true)
    setTimeout(() => {
      setOrderSuccess(false)
      setCurrentPage('dashboard')
    }, 3000)
  }

  // ✅ FIXED USER LOGOUT
  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("user")
    setMode("user")
    setCurrentPage('home')
  }

  // ✅ FIXED VENDOR LOGOUT
  const handleVendorLogout = () => {
    localStorage.removeItem("vendorToken")
    localStorage.removeItem("storeId")
    setMode("user")
    setCurrentPage('home')
  }

  return (
    <>
      <nav className="navbar">
        <div className="logo-container,logo-wrapper" onClick={showHomePage}>
  <img src="/famous.jpg" alt="logo" className="logo-img" />
  <span className="logo-text">FAMOUSER</span>
</div>
        <ul className="nav-links">
          {mode === "user" && (
            <>
              <li><a onClick={showHomePage}>Home</a></li>
              <li><a onClick={showExplore}>Explore</a></li>
              <li><a onClick={showOrders}>Orders</a></li>
              <li><a onClick={showRewards}>Rewards</a></li>
              <li><a onClick={showVendor}>Vendor</a></li>
            </>
          )}
        </ul>

<div className="auth-buttons">

  {/* ✅ Vendor logged in */}
  {isVendorLoggedIn ? (
    <button className="nav-btn logout-btn" onClick={handleVendorLogout}>
      Vendor Logout
    </button>

  /* ✅ User logged in */
  ) : user ? (
    <button className="nav-btn logout-btn" onClick={handleLogout}>
      Logout
    </button>

  /* ✅ No one logged in */
  ) : (
    <>
      <button className="nav-btn login-btn" onClick={() => showAuthPage(true)}>
        Login
      </button>
      <button className="nav-btn signup-btn" onClick={() => showAuthPage(false)}>
        Signup
      </button>
    </>
  )}

</div>
      </nav>

      {currentPage === 'home' && <Home onGetStarted={() => showAuthPage(false)} />}

      {currentPage === 'auth' && (
        <AuthPage
          initialIsLogin={isLoginMode}
          onLoginSuccess={showDashboard}
          onSwitchToHome={showHomePage}
        />
      )}

      {currentPage === 'dashboard' && user && <Dashboard user={user} />}

      {currentPage === 'explore' && <Explore onSelectStore={showStoreMenu} />}

      {currentPage === 'store-menu' && selectedStore && (
        <StoreMenu
          store={selectedStore}
          onBack={() => setCurrentPage('explore')}
          onAddToCart={handleAddToCart}
          onViewCart={handleViewCart}
          cartCount={getUserCartCount()}
          cartItems={getUserCart()}
          user={user}
        />
      )}

      {currentPage === 'cart' && user && selectedStore && (
        <Cart
          hotel={selectedStore}
          cartItems={getUserCart()}
          user={user}
          onBack={() => setCurrentPage('store-menu')}
          onCheckout={handleCheckout}
          onRemoveItem={handleRemoveFromCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
      )}

      {currentPage === 'payment' && user && selectedStore && (
        <Payment
          store={selectedStore}
          total={checkoutTotal}
          cartItems={getUserCart()}
          user={user}
          onBack={() => setCurrentPage('cart')}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {currentPage === 'orders' && (
        <Orders user={user} onBack={() => setCurrentPage('dashboard')} />
      )}

      {currentPage === 'rewards' && user && (
        <Rewards user={user} onBack={() => setCurrentPage('dashboard')} />
      )}

      {currentPage === 'vendor-auth' && (
        <VendorAuth
          onLoginSuccess={() => setCurrentPage('vendor-dashboard')}
          onBack={() => setCurrentPage('home')}
        />
      )}

      {currentPage === 'vendor-dashboard' && (
        <Vendor onBack={() => setCurrentPage('home')} />
      )}

      {orderSuccess && (
        <div className="success-toast">
          🎉 Order placed successfully!
        </div>
      )}
    </>
  )
}

export default App;