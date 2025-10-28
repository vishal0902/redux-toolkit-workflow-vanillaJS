const store = require("./app/store");
const { burgerActions } = require("./features/burgerSlice");
const { pizzaActions } = require("./features/pizzaSlice");
const { fetchProductsTitle } = require("./features/productSlice");

console.log("Initial state: ", store.getState());

const unsubscribe = store.subscribe (() =>
  console.log("Updated state: ", store.getState())
);

// store.dispatch(pizzaActions.pizza_order());
// store.dispatch(burgerActions.burger_order());
// store.dispatch(burgerActions.burger_order());
// store.dispatch(burgerActions.burger_order());

store.dispatch(fetchProductsTitle()).then(() => console.log('Upadated state: ', store.getState()) );

unsubscribe();
