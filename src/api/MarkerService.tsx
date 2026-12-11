import {collection, getDocs} from "firebase/firestore";
import {db} from "../firebase.ts";

import  {store} from "../store/store.ts";
import {loadMarkers} from "../store/slice/MarkerSlice.ts";

import type {Marker} from "../type/Marker.tsx";

export const markerLoader = async () => {
    try {
        const query = await getDocs(collection(db, "markers"));
        const markers: Marker[] = [];
        for (const document of query.docs) {
            const marker = {...document.data(), id: document.id} as Marker;
            markers.push(marker);
        }
        store.dispatch(loadMarkers(markers));
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
};