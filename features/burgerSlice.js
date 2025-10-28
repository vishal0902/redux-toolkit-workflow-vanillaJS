const { createSlice } = require("@reduxjs/toolkit");
const { pizzaActions } = require("./pizzaSlice");

const initialState = {
  burgerBuns: 400,
};

const burgerSlice = createSlice({
  name: "burger",
  initialState,
  reducers: {
    burger_order: (state) => {
      state.burgerBuns -= 1;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(pizzaActions.pizza_order, (state) => {
      state.burgerBuns--;
    });
  },
});

// console.log(pizzaSlice);

module.exports = burgerSlice.reducer;
module.exports.burgerActions = burgerSlice.actions;
