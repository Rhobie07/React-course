import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";
import axios from "axios";
import { useState } from "react";

export function CartItemDetails({ cartItem, deliveryOptions, loadCart }) {
  const [showQuantity, setShowQuantity] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  const updateQuantity = async () => {
    if (showQuantity) {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantity),
      });
      await loadCart();
      setShowQuantity(false);
    } else {
      setShowQuantity(true);
    }
  };

  return (
    <div className="cart-item-details-grid">
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            {showQuantity ? (
              <input
                type="text"
                className="quantity-input"
                value={quantity}
                onChange={(event) => {
                  setQuantity(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    updateQuantity();
                  } else if (event.key === "Escape") {
                    setQuantity(cartItem.quantity);
                    setShowQuantity(false);
                  }
                }}
              />
            ) : (
              <span className="quantity-label">{cartItem.quantity}</span>
            )}
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateQuantity}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>

      <DeliveryOptions
        cartItem={cartItem}
        deliveryOptions={deliveryOptions}
        loadCart={loadCart}
      />
    </div>
  );
}
