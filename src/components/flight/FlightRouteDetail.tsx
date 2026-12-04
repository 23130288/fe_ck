import "../../css/components/FlightRouteDetail.css";

import type {Flight} from "../../store/slice/ProductSlice.ts";
import type FareOption from "../../type/FareOption.tsx";
import type {FlightSegment} from "../../type/Flight.tsx";

interface FlightRouteProps {
    departure: Flight["departure"];
    arrival: Flight["arrival"];
    flight: Flight;
    fare: FareOption;
    duration: string;
    stops: number;
    segments?: FlightSegment[];
}

export default function FlightRouteDetail({departure, arrival, flight, fare, duration, stops, segments}: FlightRouteProps) {
    return (<>
        <div className="flight-route-detail flex vertical">
            <h1>Chuyến bay đến {arrival.city}</h1>
            <span>{stops === 0 ? "Direct" : `${stops} stops`} . {duration}</span>
            <div className="split-box">
                <div className="flight-detail-box flex vertical">
                    {segments && segments.length > 0 ? (
                        segments.map((segment, index) => (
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
                                    <div className="airline-box flex horizontal">
                                        <img src={segment.airline_logo} alt={segment.airline}/>
                                        <div className="airline-info-box flex vertical">
                                            <span>{segment.airline}</span>
                                            <span>{segment.flight_number} . {fare.cabin_class}</span>
                                            <span>Thời gian bay {segment.duration}</span>
                                        </div>
                                    </div>
                                </div>
                                {index < segments.length - 1 && (
                                    <div className="layover-item flex">
                                        <div className="route-marker flex vertical">
                                            <span className="route-dashed-line"></span>
                                        </div>
                                        <div className="route-content">
                                            <span><i className="fa-regular fa-clock"></i> Layover {segment.layover_duration}</span>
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
                            <div className="airline-box flex horizontal">
                                <img src={flight.airline_logo} alt={flight.airline}/>
                                <div className="airline-info-box flex vertical">
                                    <span>{flight.airline}</span>
                                    <span>{flight.flight_number}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </>);
}