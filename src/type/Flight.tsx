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