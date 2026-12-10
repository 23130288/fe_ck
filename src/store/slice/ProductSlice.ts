import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

import type {Tour} from "../../type/Tour.tsx";
import type {Hotel} from "../../type/Hotel.tsx";
import type {Flight} from "../../type/Flight.tsx";
import type {Attraction} from "../../type/Attraction.tsx";

interface ProductState {
    tours: Tour[];
    flights: Flight[];
    hotels: Hotel[];
    attractions: Attraction[];
    aDayTours: Tour[];
}

const initialState: ProductState = {
    tours: [],
    flights: [],
    hotels: [],
    attractions: [],
    aDayTours: []
};

const productSlice = createSlice({
    initialState,
    name: 'ListProduct',
    reducers: {
        loadTours: (state, action: PayloadAction<Tour[]>) => {
            state.tours = action.payload;
        },

        loadFlights: (state, action: PayloadAction<Flight[]>) => {
            state.flights = action.payload;
        },

        loadHotels: (state, action: PayloadAction<Hotel[]>) => {
            state.hotels = action.payload;
        },

        loadAttractions: (state, action: PayloadAction<Attraction[]>) => {
            state.attractions = action.payload;
        },

        loadADayTours: (state, action: PayloadAction<Tour[]>) => {
            state.aDayTours = action.payload;
        }
    }
})
export const {
    loadTours,
    loadFlights,
    loadHotels,
    loadAttractions,
    loadADayTours
} = productSlice.actions;
export default productSlice.reducer;