import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice.jsx";

const plantCategories = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        price: 15,
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7f?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: 2,
        name: "Peace Lily",
        price: 18,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      {
        id: 3,
        name: "ZZ Plant",
        price: 20,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: 4,
        name: "Aloe Vera",
        price: 12,
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8c26a9c?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    category: "Decorative Indoor Plants",
    plants: [
      {
        id: 5,
        name: "Monstera",
        price: 25,
        image: "https://images.unsplash.com/photo-1614594075927-b7c8f41f6b44?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: 6,
        name: "Fiddle Leaf Fig",
        price: 30,
        image: "https://images.unsplash.com/photo-1597055181449-13c0d2e7e6e7?auto=format&fit=crop&w=600&q=80"
      }
    ]
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (plantId) => {
    return cartItems.some((item) => item.id === plantId);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <main className="product-page">
      <section className="page-title-section">
        <h1>Our Houseplants</h1>
        <p>Choose from our collection of beautiful indoor plants.</p>
      </section>

      {plantCategories.map((group) => (
        <section key={group.category} className="category-section">
          <h2>{group.category}</h2>

          <div className="product-grid">
            {group.plants.map((plant) => (
              <article key={plant.id} className="product-card">
                <img src={plant.image} alt={plant.name} className="product-image" />

                <div className="product-details">
                  <h3>{plant.name}</h3>
                  <p className="price">${plant.price}</p>

                  <button
                    className={isInCart(plant.id) ? "add-btn disabled-btn" : "add-btn"}
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.id)}
                  >
                    {isInCart(plant.id) ? "Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export default ProductList;