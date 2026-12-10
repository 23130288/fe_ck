export interface Flight {
    id: number;
    product_type: "flight";
    trip_type: "one_way" | "round_trip";
    flight_type: "domestic" | "international";

    airline: string;
    airline_logo: string;
    flight_number: string;

    departure: AirportInfo;
    arrival: AirportInfo;
    duration: string;
    stops: number;
    segments?: FlightSegment[];

    return_departure?: AirportInfo;
    return_arrival?: AirportInfo;
    return_duration?: string;
    return_stops?: number;
    return_segments?: FlightSegment[];

    price: number;
    seats_available: number;
    fare_options: FareOption[];
}

export interface FareOption {
    fare_id: string;
    name: string;
    cabin_class: string;
    price: number;
    baggage: {
        carry_on: string;
        checked: string;
    };
    refundable: boolean;
    changeable: boolean;
}

export interface AirportInfo {
    airport: string;
    airport_code: string;
    city: string;
    country: string;
    date: string;
    time: string;
}

export interface FlightSegment {
    departure: AirportInfo;
    arrival: AirportInfo;
    airline: string;
    airline_logo: string;
    flight_number: string;
    duration: string;
    layover_duration?: string;
}