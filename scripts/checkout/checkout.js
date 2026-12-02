import { renderOrderSummary } from './orderSummary.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { loadProducts, loadProductsFetch } from '../../data/products.js';
import { loadCart } from '../../data/cart.js';
//import '../../data/cart-class.js';
//import '../../data/backend-practice.js';

export async function loadPage() {
  try {
    await loadProductsFetch();
    await new Promise((resolve, reject) => {
      //reject('Error loading cart');
      loadCart(resolve);
    });
    renderOrderSummary();
    renderPaymentSummary();
  } catch (error) {
    console.error(error);
  }
}
loadPage();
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
