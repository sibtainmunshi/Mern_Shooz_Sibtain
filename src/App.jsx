import { Routes, Route } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import CartDrawer from "./components/cart/CartDrawer"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import ProductDetail from "./pages/ProductDetail"
import Blog from "./pages/Blog"
import BlogPost from "./pages/BlogPost"
import Cart from "./pages/Cart"

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
      <Footer />

      {/* Shown on every page, outside the routes */}
      <CartDrawer />
      <ToastContainer position="bottom-right" autoClose={2500} newestOnTop />
    </>
  )
}

export default App
