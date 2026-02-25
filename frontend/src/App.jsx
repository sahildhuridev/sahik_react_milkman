import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Users from "./pages/Users"
import Categories from "./pages/Categories"
import Products from "./pages/Products"
import Customers from "./pages/Customers"
import Subscriptions from "./pages/Subscriptions"

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/products" element={<Products />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
        </Routes>
      </main>
    </div>
  )
}

export default App