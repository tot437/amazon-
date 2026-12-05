import { cart } from '../data/cart.js';
import { orders } from '../data/orders.js';
import { getProduct, loadProductsFetch } from '../data/products.js';
import { getDeliveryOption } from '../data/deliveryOption.js';

const trackingStates = JSON.parse(localStorage.getItem('trackingStates')) || {};

function saveTrackingLocalStorage() {
  localStorage.setItem('trackingStates', JSON.stringify(trackingStates));
}

function formatDeliveryDate(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });
}

function getEstimatedDeliveryDate(order, orderItem) {
  if (orderItem && orderItem.estimatedDeliveryTime) {
    return formatDeliveryDate(orderItem.estimatedDeliveryTime);
  }

  const baseDate = order && order.orderTime ? new Date(order.orderTime) : new Date();
  const deliveryOption = getDeliveryOption(orderItem ? orderItem.deliveryOptionId : '1');
  const deliveryDate = new Date(baseDate);
  deliveryDate.setDate(deliveryDate.getDate() + deliveryOption.deliveryDays);

  return formatDeliveryDate(deliveryDate.toISOString());
}

function calculateProgressPercent(order, orderItem) {
  const trackingKey = `${order.id}_${orderItem.productId || orderItem.id}`;
  if (typeof trackingStates[trackingKey] === 'number') {
    return trackingStates[trackingKey];
  }

  const orderTime = order.orderTime ? new Date(order.orderTime).getTime() : Date.now();
  const deliveryOption = getDeliveryOption(orderItem.deliveryOptionId);
  const deliveryTime = orderItem.estimatedDeliveryTime
    ? new Date(orderItem.estimatedDeliveryTime).getTime()
    : orderTime + deliveryOption.deliveryDays * 24 * 60 * 60 * 1000;

  const totalDuration = Math.max(deliveryTime - orderTime, 1);
  const elapsedTime = Date.now() - orderTime;
  const percent = Math.min(Math.max(Math.round((elapsedTime / totalDuration) * 100), 10), 100);

  trackingStates[trackingKey] = percent;
  saveTrackingLocalStorage();

  return percent;
}

function updateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  const cartQuantityElement = document.querySelector('.js-cart-quantity');
  if (cartQuantityElement) {
    cartQuantityElement.textContent = cartQuantity;
  }
}

export function renderTrackingPage() {
  updateCartQuantity();

  const url = new URL(window.location.href);
  const orderId = url.searchParams.get('orderId');
  const productId = url.searchParams.get('productId');

  const matchingOrder = orders.find((order) => order.id === orderId) || orders[0];
  if (!matchingOrder || !matchingOrder.products || matchingOrder.products.length === 0) {
    return;
  }

  const matchingOrderItem =
    matchingOrder.products.find((item) => (item.productId || item.id) === productId) ||
    matchingOrder.products[0];

  const resolvedProductId = matchingOrderItem.productId || matchingOrderItem.id;
  const matchingProduct = getProduct(resolvedProductId);
  if (!matchingProduct) {
    return;
  }

  const deliveryDateText = getEstimatedDeliveryDate(matchingOrder, matchingOrderItem);
  const progressPercent = calculateProgressPercent(matchingOrder, matchingOrderItem);

  let statusClass = 'Preparing';
  if (progressPercent >= 100) {
    statusClass = 'Delivered';
  } else if (progressPercent >= 50) {
    statusClass = 'Shipped';
  }

  const trackingHTML = `
    <a class="back-to-orders-link link-primary" href="orders.html">
      View all orders
    </a>

    <div class="delivery-date">
      Arriving on ${deliveryDateText}
    </div>

    <div class="product-info">
      ${matchingProduct.name}
    </div>

    <div class="product-info">
      Quantity: ${matchingOrderItem.quantity}
    </div>

    <img class="product-image" src="${matchingProduct.image}" alt="${matchingProduct.name}">

    <div class="progress-labels-container">
      <div class="progress-label ${statusClass === 'Preparing' ? 'current-status' : ''}">
        Preparing
      </div>
      <div class="progress-label ${statusClass === 'Shipped' ? 'current-status' : ''}">
        Shipped
      </div>
      <div class="progress-label ${statusClass === 'Delivered' ? 'current-status' : ''}">
        Delivered
      </div>
    </div>

    <div class="progress-bar-container">
      <div class="progress-bar js-progress-bar" style="width: ${progressPercent}%;"></div>
    </div>
  `;

  const orderTrackingElement = document.querySelector('.js-order-tracking');
  if (orderTrackingElement) {
    orderTrackingElement.innerHTML = trackingHTML;
  }
}

loadProductsFetch().then(() => {
  renderTrackingPage();
});