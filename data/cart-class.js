export function Cart(localStorageKey) {
  const cart = {
    cartItems,
    localStorageKey,
    constructor(localStorageKey) {

      this.localStorageKey = localStorageKey;
      this.loadFromStorage();
    },
    loadFromStorage: function () {
      this.cartItems = JSON.parse(this.localStorage.getItem(this.localStorageKey));

      if (!this.cartItems) {
        this.cartItems = [{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        }, {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }];
      }
    },

    incrementQuantity: function (productId) {
      let matchingItem;

      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      if (matchingItem) {
        matchingItem.quantity += 1;
        this.saveToStorage();
      }
    },

    saveToStorage: function () {
      localStorage.setItem(this.localStorageKey, JSON.stringify(this.cartItems));
    },

    addToCart: function (productId) {
      let matchingItem;
      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        };
      });
      if (matchingItem) {
        matchingItem.quantity += 1;
      } else {
        this.cartItems.push({
          productId: productId,
          quantity: 1,
          deliveryOptionId: '1'
        });
      }
      this.saveToStorage();
    },

    removeFromCart: function (productId) {
      const newCart = [];
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId != productId) {
          newCart.push(cartItem);
        }
      });
      this.cartItems = newCart;
      this.saveToStorage();
    },

    updateDeliveryOption: function (productId, deliveryOptionId) {
      let matchingItem;
      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        };
      });
      if (matchingItem) {
        matchingItem.deliveryOptionId = deliveryOptionId;
        this.saveToStorage();
      }
    }
  };
  return cart;
};

const cart = new Cart('cart-oop');
const businessCart = new Cart('business-cart-oop');
console.log(cart);
console.log(businessCart);


