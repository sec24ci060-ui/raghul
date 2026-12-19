import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const itemTotal = (item) => item.cost * item.quantity;

  const calculateTotalAmount = () =>
    cartItems.reduce((sum, item) => sum + itemTotal(item), 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckoutShopping = () => {
    alert('Coming Soon');
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      <div className="cart-total-amount">
        Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
      </div>

      {cartItems.length === 0 && (
        <p className="empty-cart">Your cart is empty. Go add some plants!</p>
      )}

      {cartItems.map((item) => (
        <div className="cart-item" key={item.name}>
          <img src={item.image} alt={item.name} />
          <div className="cart-item-details">
            <h3>{item.name}</h3>
            <div>Unit price: ${item.cost.toFixed(2)}</div>
            <div className="cart-item-quantity">
              <button onClick={() => handleDecrement(item)} aria-label="Decrease quantity">-</button>
              <span>{item.quantity}</span>
              <button onClick={() => handleIncrement(item)} aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div className="cart-item-total">
            Total: ${itemTotal(item).toFixed(2)}
          </div>
          <button className="cart-item-delete" onClick={() => handleRemove(item)}>
            Delete
          </button>
        </div>
      ))}

      <div className="cart-actions">
        <button className="continue-button" onClick={onContinueShopping}>
          Continue Shopping
        </button>
        <button className="checkout-button" onClick={handleCheckoutShopping}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartItem;
