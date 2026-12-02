import { renderOrderSummary } from './orderSummary.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { loadProducts, loadProductsFetch } from '../../data/products.js';
import { loadCart } from '../../data/cart.js';
//import '../../data/cart-class.js';
//import '../../data/backend-practice.js';

export async function loadPage() { };
loadPage().then(async () => {
  await loadProductsFetch().then(async () => {
    await loadCart(() => {
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
});

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })
]).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
});*/

/*
then(() => {
  return new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  });
}).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/


/*
loadProducts(() => {
  loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
  });

});
*/
