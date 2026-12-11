import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

import type {Marker} from "../../type/Marker.tsx";

interface MarkerState {
    flightMarkers: Marker[];
}

const initialState: MarkerState = {
    flightMarkers: []
};

const markerSlice = createSlice({
    initialState,
    name: "ListMarkers",
    reducers: {
        loadMarkers: (state, action: PayloadAction<Marker[]>) => {
            state.flightMarkers = action.payload;
        }
    }
});

export const {
    loadMarkers
} = markerSlice.actions;
export default markerSlice.reducer;