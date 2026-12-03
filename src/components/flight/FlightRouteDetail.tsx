import "../../css/components/FlightRouteDetail.css";

import type {Flight} from "../../store/slice/ProductSlice.ts";
import type FareOption from "../../type/FareOption.tsx";

export interface FlightRouteProps {
    departure: Flight["departure"];
    arrival: Flight["arrival"];
    flight: Flight;
    fare: FareOption;
}

export default function FlightRouteDetail({departure, arrival, flight}: FlightRouteProps) {
    return (<>
        <div className="flight-route-detail flex vertical">
            <h1>Chuyến bay đến {arrival.city}</h1>
            <span>{flight.stops === 0 ? "Direct" : `${flight.stops} stops`} . {flight.duration}</span>
            <div className="split-box">
                <div className="flight-detail-box flex vertical">
                    {flight.segments && flight.segments.length > 0 ? (
                        flight.segments.map((segment, index) => (
                            <div className="segment-group flex vertical" key={index}>
                                <div className="segment-main">
                                    <div className="segment-timeline">
                                        <div className="route-item flex">
                                            <div className="route-marker flex vertical">
                                                <span className="route-dot"></span>
                                                <span className="route-line"></span>
                                            </div>
                                            <div className="route-content">
                                                <span
                                                    className="time">{segment.departure.date} · {segment.departure.time}</span>
                                                <span
                                                    className="code-airport">{segment.departure.airport_code} · {segment.departure.airport}</span>
                                            </div>
                                        </div>

                                        <div className="route-item flex">
                                            <div className="route-marker flex vertical">
                                                <span className="route-dot"></span>
                                                {index < flight.segments!.length - 1 && (
                                                    <span className="route-dashed-line"></span>)}
                                            </div>
                                            <div className="route-content">
                                                <span
                                                    className="time">{segment.arrival.date} · {segment.arrival.time}</span>
                                                <span
                                                    className="code-airport">{segment.arrival.airport_code} · {segment.arrival.airport}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="airline-box">
                                        <img src={segment.airline_logo} alt={segment.airline}/>
                                        <span>{segment.airline}</span>
                                        <span>{segment.flight_number}</span>
                                    </div>
                                </div>
                                {index < flight.segments!.length - 1 && (
                                    <div className="layover-item flex">
                                        <div className="route-marker flex vertical">
                                            <span className="route-dashed-line"></span>
                                        </div>
                                        <div className="route-content">
                                            <span>Layover {segment.layover_duration}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="segment-main">
                            <div className="segment-timeline">
                                <div className="route-item flex">
                                    <div className="route-marker flex vertical">
                                        <span className="route-dot"></span>
                                        <span className="route-line"></span>
                                    </div>
                                    <div className="route-content">
                                        <span className="time">{departure.date} · {departure.time}</span>
                                        <span
                                            className="code-airport">{departure.airport_code} · {departure.airport}</span>
                                    </div>
                                </div>

                                <div className="route-item flex">
                                    <div className="route-marker flex vertical">
                                        <span className="route-dot"></span>
                                    </div>
                                    <div className="route-content">
                                        <span className="time">{arrival.date} · {arrival.time}</span>
                                        <span className="code-airport">{arrival.airport_code} · {arrival.airport}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="airline-box">
                                <img src={flight.airline_logo} alt={flight.airline}/>
                                <span>{flight.airline}</span>
                                <span>{flight.flight_number}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </>);
}