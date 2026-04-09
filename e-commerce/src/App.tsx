import { Routes, Route, Outlet } from 'react-router-dom'
import Loginform from './pages/Loginform'
import Categories from './pages/Categories'
import Products from './pages/Product'
import ProductDetails from './pages/ProductDetails'
import ProtectedRoute from './components/protectedRoute'
import Navbar from './components/Navbar'

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
function App() {

  return (
    <>
      <Routes>

        <Route path="/login" element={<Loginform />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/categories" element={<Categories />} />
            <Route path='/categories/:categoryId' element={<Products />} />
            <Route path='/products/:productId' element={<ProductDetails />} />
          </Route>
        </Route>
      </Routes>
    </>
  )
}
export default App
