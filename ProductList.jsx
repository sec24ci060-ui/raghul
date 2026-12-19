import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const img = (label, color) =>
  `https://placehold.co/300x300/${color}/ffffff?text=${encodeURIComponent(label)}`;

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: img('Snake Plant', '2e7d32'), description: 'Produces oxygen at night, improving air quality.', cost: 15 },
      { name: 'Spider Plant', image: img('Spider Plant', '388e3c'), description: 'Filters formaldehyde and xylene from the air.', cost: 12 },
      { name: 'Peace Lily', image: img('Peace Lily', '43a047'), description: 'Removes mold spores and purifies the air.', cost: 18 },
      { name: 'Boston Fern', image: img('Boston Fern', '4caf50'), description: 'Adds humidity and removes toxins naturally.', cost: 20 },
      { name: 'Rubber Plant', image: img('Rubber Plant', '1b5e20'), description: 'Easy-care plant that absorbs airborne chemicals.', cost: 17 },
      { name: 'Aloe Vera', image: img('Aloe Vera', '558b2f'), description: 'Purifies the air and soothes burns and cuts.', cost: 14 },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: img('Lavender', '7e57c2'), description: 'Calming scent that promotes relaxation and sleep.', cost: 20 },
      { name: 'Jasmine', image: img('Jasmine', '9575cd'), description: 'Sweet floral fragrance that uplifts the mood.', cost: 18 },
      { name: 'Rosemary', image: img('Rosemary', '689f38'), description: 'Woody aroma, great for cooking and memory.', cost: 15 },
      { name: 'Mint', image: img('Mint', '66bb6a'), description: 'Refreshing scent, ideal for teas and cocktails.', cost: 12 },
      { name: 'Lemon Balm', image: img('Lemon Balm', '9ccc65'), description: 'Lemony fragrance that reduces stress.', cost: 14 },
      { name: 'Gardenia', image: img('Gardenia', '81c784'), description: 'Rich, creamy blossoms with a heady perfume.', cost: 22 },
    ],
  },
  {
    category: 'Low Light Plants',
    plants: [
      { name: 'ZZ Plant', image: img('ZZ Plant', '33691e'), description: 'Thrives in low light and needs very little water.', cost: 25 },
      { name: 'Pothos', image: img('Pothos', '2e7d32'), description: 'Trailing vine that tolerates dim corners.', cost: 10 },
      { name: 'Cast Iron Plant', image: img('Cast Iron', '1b5e20'), description: 'Nearly indestructible, perfect for dark rooms.', cost: 23 },
      { name: 'Chinese Evergreen', image: img('Evergreen', '388e3c'), description: 'Patterned leaves that do well in shade.', cost: 19 },
      { name: 'Dracaena', image: img('Dracaena', '43a047'), description: 'Tall, elegant and happy in indirect light.', cost: 21 },
      { name: 'Parlor Palm', image: img('Parlor Palm', '4caf50'), description: 'Compact palm that adapts to low light.', cost: 24 },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand" onClick={onHomeClick}>
          🌿 Paradise Nursery
        </div>
        <div className="navbar-links">
          <a onClick={onHomeClick}>Home</a>
          <a onClick={() => setShowCart(false)}>Plants</a>
          <a
            className="cart-link"
            onClick={() => setShowCart(true)}
            aria-label="Cart"
            title="Cart"
          >
            🛒
            <span className="cart-count">{totalItems}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid-container">
          {plantsArray.map((group) => (
            <section key={group.category}>
              <h2 className="category-title">{group.category}</h2>
              <div className="product-grid">
                {group.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="description">{plant.description}</p>
                    <div className="price">${plant.cost}</div>
                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
