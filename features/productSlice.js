const { createAsyncThunk } = require("@reduxjs/toolkit");
const { createSlice } = require("@reduxjs/toolkit");
const { default: axios } = require("axios");

const initialState = {
  loading: false,
  productsTitle: [],
  error: "",
};

const fetchProductsTitle = createAsyncThunk(
  "product/fetch_productTitle",
  () => {
    return axios
      .get("https://fakestoreapi.com/products")
      .then((response) => response.data.map((product) => product.title));
  }
);

const productSlice = createSlice({
  name: "product",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProductsTitle.pending, state => {state.loading = true}
    );
    builder.addCase(fetchProductsTitle.fulfilled, (state, action) => {
      state.loading = false,
      state.productsTitle = action.payload
    });
    builder.addCase(fetchProductsTitle.rejected, (state, action) => {
      state.loading = true,
      state.error = action.error.message
    });
  },
});

// console.log(productSlice);

module.exports = productSlice.reducer;
module.exports.fetchProductsTitle = fetchProductsTitle;
