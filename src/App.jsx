import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";
import { fetchProducts } from "./redux/productsSlice";
import { selectCartItems } from "./redux/cartSlice";
import { saveCart } from "./utils/cartUtils";

function AppContent() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const cartItems = useSelector(selectCartItems);
  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);
  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);
  const retry = () => dispatch(fetchProducts());
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={items}
                status={status}
                error={error}
                onRetry={retry}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Products
                products={items}
                status={status}
                error={error}
                onRetry={retry}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductDetails
                products={items}
                status={status}
                error={error}
                onRetry={retry}
              />
            }
          />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
