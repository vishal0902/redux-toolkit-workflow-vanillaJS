const { configureStore } = require("@reduxjs/toolkit");
const pizzaReducer = require("../features/pizzaSlice");
const burgerReducer = require("../features/burgerSlice");
const productReducer = require("../features/productSlice");
// const { createLogger } = require("redux-logger");

const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
    burger: burgerReducer,
    product: productReducer,
  },
  //   middleware: (getDefaultMiddleware) => {
  //     return getDefaultMiddleware().concat(createLogger());
  //   },
});

module.exports = store;
