import type Review from "./Review.tsx";

export interface RoomType {
    id: number;
    name: string;
    image: string;
    price: number;
    capacity: number;
    quantity: number;
    description: string;
}

export interface Hotel {
    id: number;
    product_type: "hotel";
    name: string;
    image: string;
    images: string[];
    place: string;
    city: string;
    country: string;
    hotel_type: "hotel" | "resort" | "homestay" | "villa";
    star_rating: number;
    price: number;
    reviewPoints: number;
    reviewNumbers: number;
    reviews: Review[];
    description: string;
    amenities: string[];
    room_types: RoomType[];
    check_in: string;
    check_out: string;
    status: string;
}