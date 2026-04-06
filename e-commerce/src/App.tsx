import { Routes, Route } from 'react-router-dom'
import Loginform from './pages/Loginform'
import Categories from './pages/Categories'
import Products from './pages/Product'
import ProductDetails from './pages/ProductDetails'
import ProtectedRoute from './components/protectedRoute'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<h1>Welcome to the App.</h1>} />
        <Route path="/login" element={<Loginform />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/categories" element={<Categories />} />
          <Route path='/categories/:categoryId' element={<Products />} />
          <Route path='/product/:productId' element={<ProductDetails />} />
        </Route>
      </Routes>
    </>
  )
}
export default App
