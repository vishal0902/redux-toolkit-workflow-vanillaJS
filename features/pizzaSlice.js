const { createSlice } = require("@reduxjs/toolkit");

const initialState = {
  pizzaBase: 100,
};

const pizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {
    pizza_order: (state) => {
      state.pizzaBase -= 1;
    },
  },
});

// console.log(pizzaSlice);

module.exports = pizzaSlice.reducer;
module.exports.pizzaActions = pizzaSlice.actions;
