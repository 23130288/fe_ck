import type Review from "./Review.tsx";
import type Schedule from "./Schedule.tsx";

export interface Tour {
    id: number;
    product_type: "tour";
    name: string;
    image: string;
    images: string[];
    place: string;
    departure_place: string;
    tour_type: "domestic" | "international";
    duration: string;
    departure_date: string[];
    price: number;
    reviewPoints: number;
    reviewNumbers: number;
    reviews: Review[];
    description: string;
    schedule?: Schedule[];
    segments?: {
        title: string;
        description: string;
    }[];
    included: string[];
    excluded: string[];
    max_guests: number;
    status: string;
    reasons_to_visit: string[];
    additional_informations: string[];
    locations: { position: [number, number] }[];
    cancellation_available: boolean;
}