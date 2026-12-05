import { cart } from './cart.js';
import { getProduct, loadProductsFetch } from './products.js';
import { getDeliveryOption } from './deliveryOption.js';
import { formatCurrency } from '../scripts/utils/mony.js';

export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
  orders.unshift(order);
  saveLocalStorage();
}

function saveLocalStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

function formatOrderDate(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric'
  });
}

function getDeliveryDateText(orderTime, deliveryOptionId) {
  const baseDate = orderTime ? new Date(orderTime) : new Date();
  const deliveryOption = getDeliveryOption(deliveryOptionId);
  const deliveryDate = new Date(baseDate);
  deliveryDate.setDate(deliveryDate.getDate() + deliveryOption.deliveryDays);

  return deliveryDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric'
  });
}

function orderProductsHTML(order) {
  let productsHTML = '';
  const orderItems = order.products || [];

  orderItems.forEach((orderItem) => {
    const productId = orderItem.productId || orderItem.id;
    const matchingProduct = getProduct(productId);
    if (!matchingProduct) {
      return;
    }

    const deliveryDateText = orderItem.estimatedDeliveryTime
      ? formatOrderDate(orderItem.estimatedDeliveryTime)
      : getDeliveryDateText(order.orderTime, orderItem.deliveryOptionId);

    productsHTML += `
      <div class="product-image-container">
        <img src="${matchingProduct.image}" alt="${matchingProduct.name}">
      </div>

      <div class="product-details">
        <div class="product-name">
          ${matchingProduct.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${deliveryDateText}
        </div>
        <div class="product-quantity">
          Quantity: ${orderItem.quantity}
        </div>
        <button class="buy-again-button button-primary">
          <img class="buy-again-icon" src="images/icons/buy-again.png" alt="">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>

      <div class="product-actions">
        <a class="track-package-button button-secondary" href="tracking.html?orderId=${order.id}&productId=${productId}">
          Track package
        </a>
      </div>
    `;
  });

  return `
    <div class="order-details-grid js-order-details-grid">
      ${productsHTML}
    </div>
  `;
}

export function renderOrdersPage() {
  let ordersHTML = '';

  orders.forEach((order) => {
    ordersHTML += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${formatOrderDate(order.orderTime)}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${formatCurrency(order.totalCostCents)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        ${orderProductsHTML(order)}
      </div>
    `;
  });

  const ordersGrid = document.querySelector('.js-orders-grid');
  if (ordersGrid) {
    ordersGrid.innerHTML = ordersHTML;
  }

  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  const cartQuantityElement = document.querySelector('.js-cart-quantity');
  if (cartQuantityElement) {
    cartQuantityElement.textContent = cartQuantity;
  }
}

loadProductsFetch().then(() => {
  renderOrdersPage();
});