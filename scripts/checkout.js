import { cart, addToCart, removeFromCart, updateDeliveryOption } from '../data/cart.js';
import { products } from '../data/products.js';
import { formatCurrency } from './utils/mony.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOption } from '../data/deliveryOption.js';

function renderOrderSummary() {
  let cartSummaryHTML = '';
  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct;

    products.forEach((product) => {
      if (product.id === productId) {
        matchingProduct = product;
      }
    });

    if (!matchingProduct) {
      return;
    }

    let matchingOption;
    deliveryOption.forEach((option) => {
      if (option.id === cartItem.deliveryOptionId) {
        matchingOption = option;
      }
    });

    const deliveryDays = matchingOption ? matchingOption.deliveryDays :
      dayjs(0, 'day');
    const deliveryDate = dayjs().add(deliveryDays, 'days');
    const dayString = deliveryDate.format('dddd, MMMM D');

    cartSummaryHTML += `
      <div class="cart-item-container
        js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date js-delivery-date-${matchingProduct.id}">
          Delivery date: ${dayString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingProduct.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>
            <div class="product-price">
              $${formatCurrency(matchingProduct.priceCents)}
            </div>
            <div class="product-quantity">
              <span>
                Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">
                Update
              </span>
              <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
  });
  function deliveryOptionHTML(matchingProduct, cartItem) {
    let html = '';

    deliveryOption.forEach((option) => {
      const today = dayjs();
      const deliveryDate = today.add(
        option.deliveryDays, // تأكد إذا كانت في ملفك deliveryDays أو deliveryDate
        'days'
      );
      const dayString = deliveryDate.format('dddd, MMMM D');

      const priceString = option.priceCents === 0
        ? 'FREE'
        : `$${formatCurrency(option.priceCents)} -`;

      const isChecked = option.id === cartItem.deliveryOptionId;
      html += `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${option.id}">
          <input type="radio" ${isChecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dayString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `;
    });

    return html;
  }

  document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
    });
  });
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const productId = element.dataset.productId;
      const deliveryOptionId = element.dataset.deliveryOptionId;

      const cartItem = cart.find((item) => item.productId === productId);
      if (cartItem) {
        cartItem.deliveryOptionId = deliveryOptionId;
      }

      let matchingOption;
      deliveryOption.forEach((option) => {
        if (option.id === deliveryOptionId) {
          matchingOption = option;
        }
      });

      const deliveryDays = matchingOption ? matchingOption.deliveryDays : deliveryOption[0].deliveryDays;
      const deliveryDate = dayjs().add(deliveryDays, 'days');
      const dayString = deliveryDate.format('dddd, MMMM D');

      const deliveryDateLabel = document.querySelector(`.js-delivery-date-${productId}`);
      if (deliveryDateLabel) {
        deliveryDateLabel.textContent = `Delivery date: ${dayString}`;
      }

      const radioInput = element.querySelector('.delivery-option-input');
      if (radioInput) {
        radioInput.checked = true;
      }
    });
  });

  document.querySelectorAll('.js-update-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      addToCart(productId);

      const updatedCartItem = cart.find((item) => item.productId === productId);
      const quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);

      if (updatedCartItem && quantityLabel) {
        quantityLabel.textContent = updatedCartItem.quantity;
      }
    });
  });

  document.querySelectorAll('.js-delete-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);

      const container = document.querySelector(`.js-cart-item-container-${productId}`);
      if (container) {
        container.remove();
      }
    });
  });
};
renderOrderSummary();