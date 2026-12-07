
import items from '../data/items.json';

export function renderCheckout(cartArray) {
  const cartItems = cartArray
    .map((id, index) => {
      const product = items.stuff.find(
        item => item.id === Number(id)
      );

      if (!product) return null;

      return {
        ...product,
        cartIndex: index
      };
    })
    .filter(Boolean);

  let subtotal = 0;
  let savings = 0;
  let cartString = '';

  cartItems.forEach((item) => {
    const salePrice = item.price - item.discount;

    subtotal += item.price;
    savings += item.discount;

    cartString += `
      <div class="checkout-item">

        <div class="checkout-image">
          <img src="${item['image-url']}" alt="${item.name}">
        </div>

        <div class="checkout-product-info">

          <div class="checkout-brand">Keurig®</div>

          <h3>${item.name}</h3>

          <div class="checkout-item-prices">
            <span class="checkout-original">
              $${item.price.toFixed(2)}
            </span>

            <span class="checkout-sale">
              $${salePrice.toFixed(2)} each
            </span>
          </div>

          <div class="checkout-quantity">
            <button
              class="quantity-display-button"
              type="button"
              disabled
            >−</button>

            <span class="quantity-display-number">1</span>

            <button
              class="quantity-display-button"
              type="button"
              disabled
            >+</button>
          </div>

        </div>

        <div class="checkout-item-actions">

          <button class="save-for-later" type="button">
            <i class="fa-regular fa-bookmark"></i>
            Save For Later
          </button>

          <span class="action-divider"></span>

          <button
            class="remove-item"
            data-index="${item.cartIndex}"
            type="button"
          >
            <i class="fa-regular fa-trash-can"></i>
            Remove
          </button>

        </div>

        <div class="checkout-item-total">
          <span class="checkout-original">
            $${item.price.toFixed(2)}
          </span>

          <strong>$${salePrice.toFixed(2)}</strong>
        </div>

      </div>
    `;
  });

  const total = subtotal - savings;

  return `
    <div class="checkout-page">

      <div class="returns-banner">
        <i class="fa-solid fa-circle-check"></i>
        Free & easy returns on all coffee makers
      </div>

      <div class="free-shipping">
        <i class="fa-regular fa-circle-check"></i>
        You get FREE shipping!
      </div>

      <div class="checkout-layout">

        <div class="checkout-left">

          <div class="checkout-heading">
            <h2>
              Cart <span>${cartItems.length}</span>
            </h2>

            <button class="remove-all">
              <i class="fa-regular fa-trash-can"></i>
              Remove All
            </button>
          </div>

          <div class="checkout-items">
            ${
              cartString ||
              '<p class="empty-cart">Your cart is empty.</p>'
            }
          </div>

        </div>

        <div class="checkout-right">

          <h2>Summary</h2>

          <div class="summary-box">

            <div class="summary-line">
              <span>
                Subtotal (${cartItems.length} Item${cartItems.length === 1 ? '' : 's'})
              </span>

              <strong>$${subtotal.toFixed(2)}</strong>
            </div>

            <div class="summary-line">
              <span>Savings & Discounts</span>

              <strong class="checkout-sale">
                - $${savings.toFixed(2)}
              </strong>
            </div>

            <div class="summary-line">
              <span>Shipping</span>
              <strong class="free-text">Free</strong>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-line order-total">
              <strong>Order Total</strong>
              <strong>$${total.toFixed(2)}</strong>
            </div>

            <button class="secure-checkout">
              <i class="fa-solid fa-shield-halved"></i>
              Secure Checkout
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
}
