import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./components/Latout"
import ProductsPage from "./pages/ProductsPage"
import ProductDetailPage from "./pages/ProductDetailPage"
import PurchasePage from "./pages/PurchasePage"
import NotFoundPage from "./pages/NotFoundPage"

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route element={<Layout />} >
                <Route index element={<ProductsPage/>} />
                <Route path="product/:id" element={<ProductDetailPage/>} />
                <Route path="purchase" element={<PurchasePage/>} />
                <Route path="*" element={<NotFoundPage/>} />
            </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App
