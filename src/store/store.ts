import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slice/ProductSlice.ts";
import orderSlice from "./slice/OrderSlice";
import markerSlice from "./slice/MarkerSlice.ts";

export const store = configureStore({
    reducer: {
        products: productSlice,
        orders: orderSlice,
        markers: markerSlice
    }
});

export type RootState = ReturnType<typeof store.getState>;