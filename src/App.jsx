import { Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import AboutUs from "./AboutUs.jsx";
import ProductList from "./ProductList.jsx";
import CartItem from "./CartItem.jsx";

function Header() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="logo-area">
        <Link to="/" className="logo-link">
          Paradise Nursery
        </Link>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart" className="cart-link">
          🛒 Cart
          <span className="cart-count">{totalQuantity}</span>
        </Link>
      </nav>
    </header>
  );
}

function LandingPage() {
  return (
    <main className="landing-page">
      <div className="landing-overlay">
        <section className="landing-content">
          <h1>Paradise Nursery</h1>
          <AboutUs />
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </section>
      </div>
    </main>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/products"
          element={
            <>
              <Header />
              <ProductList />
            </>
          }
        />

        <Route
          path="/cart"
          element={
            <>
              <Header />
              <CartItem />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;