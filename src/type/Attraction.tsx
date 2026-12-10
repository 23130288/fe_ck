import type Review from "./Review.tsx";

export interface TicketType {
    id: number;
    name: string;
    description: string;
    price: number;
    ticket_category: string;
    age_range?: string;
    benefits: string[];
}

export interface Attraction {
    id: number;
    product_type: "attraction";
    name: string;
    image: string;
    images: string[];
    place: string;
    address: string;
    attraction_type: string;
    price: number;
    reasons_to_visit: string[];
    destination: {
        name: string;
        address: string;
        description: string;
    };
    ticket_types: TicketType[];
    opening_hours: {
        open: string;
        close: string;
        days: string[];
    };
    services: {
        free_cancellation: boolean;
        cancellation_deadline?: string;
        instant_confirmation: boolean;
        mobile_ticket: boolean;
        description?: string[];
    };
    included: string[];
    excluded: string[];
    reviewPoints: number;
    reviewNumbers: number;
    reviews: Review[];
    description: string;
    time_slots?: string[];
}