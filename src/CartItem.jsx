import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  deleteItem
} from "./CartSlice.jsx";

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const totalCost = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Coming Soon");
  };

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <section className="empty-cart">
          <h1>Your Shopping Cart</h1>
          <p>Your cart is currently empty.</p>
          <Link to="/products" className="continue-btn">
            Continue Shopping
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <section className="cart-summary">
        <h1>Your Shopping Cart</h1>
        <p>
          <strong>Total Plants:</strong> {totalQuantity}
        </p>
        <p>
          <strong>Total Cost:</strong> ${totalCost.toFixed(2)}
        </p>
      </section>

      <section className="cart-items">
        {cartItems.map((item) => {
          const itemTotal = item.price * item.quantity;

          return (
            <article key={item.id} className="cart-card">
              <img src={item.image} alt={item.name} className="cart-image" />

              <div className="cart-info">
                <h2>{item.name}</h2>
                <p>Unit Price: ${item.price.toFixed(2)}</p>
                <p>Total: ${itemTotal.toFixed(2)}</p>

                <div className="quantity-controls">
                  <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => dispatch(increaseQuantity(item.id))}>
                    +
                  </button>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => dispatch(deleteItem(item.id))}
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <section className="cart-actions">
        <Link to="/products" className="continue-btn">
          Continue Shopping
        </Link>

        <button className="checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>
      </section>
    </main>
  );
}

export default CartItem;