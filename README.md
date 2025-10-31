### Redux Toolkit with Vanilla JavaScript

A minimal, educational repo demonstrating Redux Toolkit patterns in plain JavaScript (no React). It covers basic slice reducers, cross-slice interactions via `extraReducers`, async flows with `createAsyncThunk`, and a small store wired together with `configureStore`.

---

### What this project shows
- **Slices**: `pizzaSlice`, `burgerSlice`, `productSlice`
- **Cross-slice reaction**: `burgerSlice` reacts to a `pizzaSlice` action via `extraReducers`
- **Async thunk**: Fetch product titles from a public API using `createAsyncThunk` + `axios`
- **Store setup**: Combine slices with `configureStore` and subscribe to state changes

---

### Tech
- **@reduxjs/toolkit**: State management primitives and helpers
- **redux**: Underlying Redux peer dependency
- **axios**: HTTP client for async example
- **redux-logger** (optional): Logging middleware (already scaffolded, commented out)

---

### Project structure
- `app/store.js`: Configures the Redux store and combines feature reducers
- `features/pizzaSlice.js`: Pizza slice with `pizza_order` reducer
- `features/burgerSlice.js`: Burger slice with `burger_order` and an `extraReducers` reaction to pizza orders
- `features/productSlice.js`: Async thunk to fetch product titles; handles loading and error
- `index.js`: Entry point, subscribes to store, dispatches actions/thunks

---

### Setup
1. Install dependencies:
```bash
npm install
```

2. Run the script (Node entry is `index.js`):
```bash
node index.js
```

Note: A `test` script is present as a placeholder. You can add a `start` script later if preferred.

---

### Key code walk-through

#### Slices
```1:15:features/pizzaSlice.js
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
```

```8:20:features/burgerSlice.js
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
```

#### Async thunk
```11:18:features/productSlice.js
const fetchProductsTitle = createAsyncThunk(
  "product/fetch_productTitle",
  () => {
    return axios
      .get("https://fakestoreapi.com/products")
      .then((response) => response.data.map((product) => product.title));
  }
);
```

```23:33:features/productSlice.js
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
```

#### Store
```7:16:app/store.js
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
```

#### Entry and usage
```1:10:index.js
const store = require("./app/store");
const { burgerActions } = require("./features/burgerSlice");
const { pizzaActions } = require("./features/pizzaSlice");
const { fetchProductsTitle } = require("./features/productSlice");

console.log("Initial state: ", store.getState());

const unsubscribe = store.subscribe (() =>
  console.log("Updated state: ", store.getState())
);
```

```12:19:index.js
// store.dispatch(pizzaActions.pizza_order());
// store.dispatch(burgerActions.burger_order());
// store.dispatch(burgerActions.burger_order());
// store.dispatch(burgerActions.burger_order());

store.dispatch(fetchProductsTitle()).then(() => console.log('Upadated state: ', store.getState()) );

unsubscribe();
```

---

### How to try things
- **See initial state and async update**:
  - Run `node index.js` as-is. You’ll see the initial state logged, then updated state after the thunk resolves.

- **Try synchronous actions**:
  - Uncomment the dispatch lines in `index.js` that call `pizzaActions.pizza_order()` and `burgerActions.burger_order()` to see state changes immediately.
  - Note how `burgerBuns` also decreases when a `pizza_order` occurs due to `extraReducers` in `burgerSlice`.

- **Enable logger middleware (optional)**:
  - In `app/store.js`, uncomment the `middleware` section and add `redux-logger`’s `createLogger()` to see action/state logs in the console.

---

### Notes & tips
- Redux Toolkit uses **Immer** under the hood, so you can write “mutating” logic (e.g., `state.burgerBuns -= 1`) in reducers safely.
- `createAsyncThunk` auto-generates pending/fulfilled/rejected action types; handle them in `extraReducers` to update loading, data, and error fields.
- For learning, keeping everything in Node is fine. If you later add a UI (e.g., React), these slices and store can be reused.

---

### Possible next steps
- Add a `start` script to `package.json` (e.g., `"start": "node index.js"`).
- Add unit tests for reducers and thunks.
- Handle more async states (e.g., reset error on new request, cache data, etc.).
- Split action creators/selectors into dedicated modules for reusability.


