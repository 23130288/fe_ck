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

export interface HouseRule {
    title: string;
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
    about_property: {
        title: string;
        description: string;
    }[];
    area_info: {
        restaurants_cafes: {
            type: string;
            name: string;
            distance: string;
        }[];
        restaurants: {
            on_site: number;
            details: {
                name: string;
                cuisine: string[];
                open_for: string[];
                ambience: string[];
            }[];
        };
    };
    facilities: {
        great_for_your_stay?: string[];
        bathroom?: string[];
        bedroom?: string[];
        view?: string[];
        outdoors?: string[];
        food_and_drink?: string[];
        internet?: string | string[];
        parking?: string | string[];
        activities?: string[];
        front_desk_services?: string[];
        cleaning_services?: string[];
        general?: string[];
        pool_and_spa?: string[];
    };
    house_rules: {
        check_in: HouseRule;
        check_out: HouseRule;
        cancellation: HouseRule;
        children: HouseRule;
        extra_beds: HouseRule;
        pets: HouseRule;
        payment: HouseRule;
        smoking: HouseRule;
        parties: HouseRule;
    };
    locations: { position: [number, number] }[];
}