import {useState} from "react";
import {useNavigate} from "react-router";

import "../../css/components/FlightItem.css";

import FlightRoute from "./FlightRoute.tsx";
import FlightRouteDetail from "./FlightRouteDetail.tsx";

import type {Flight} from "../../store/slice/ProductSlice.ts";
import type FareOption from "../../type/FareOption.tsx";

interface FlightItemProps {
    flight: Flight;
}

export default function FlightItem({flight}: FlightItemProps) {
    const navigate = useNavigate();
    const [showFares, setShowFares] = useState(false);
    const [selectedFare, setSelectedFare] = useState<FareOption | null>(null);

    const firstFare = flight.fare_options?.[0];
    return (
        <div className="flight-item">
            <div className="split-box grid">
                <div className="list-item-info-box flex vertical">
                    <FlightRoute departure={flight.departure} arrival={flight.arrival}
                                 flight={flight} duration={flight.duration} stops={flight.stops}/>
                    {flight.trip_type === "round_trip" && (
                        <FlightRoute departure={flight.return_departure!} arrival={flight.return_arrival!}
                                     flight={flight} duration={flight.return_duration!}
                                     stops={flight.return_stops ?? 0}/>
                    )}
                    <div className="airline-name"><span>{flight.airline}</span></div>
                </div>
                <div className="pricing-box grid">
                    {firstFare && (
                        <div className="more-info-box grid">
                            <div className="left-box flex vertical">
                                <span>{firstFare.name}</span>
                                <div className="list-packages flex horizontal">
                                    {firstFare.baggage.carry_on !== "Not included" && (
                                        <i className="fa-solid fa-suitcase"></i>)}
                                    {firstFare.baggage.checked !== "Not included" && (
                                        <i className="fa-solid fa-suitcase-rolling"></i>)}
                                    {firstFare.refundable && (<i className="fa-solid fa-hand-holding-dollar"></i>)}
                                    {firstFare.changeable && (<i className="fa-solid fa-rotate"></i>)}
                                </div>
                            </div>
                            <div className="right-box">
                                <span>{firstFare.price.toLocaleString("vi-VN")} VNĐ</span>
                            </div>
                        </div>
                    )}
                    <div className="button-box grid">
                        <button className="fare-options-button" onClick={() => setShowFares(!showFares)}>
                            Chọn giá vé <i className={`fa-solid ${showFares ? "fa-angle-up" : "fa-angle-down"}`}></i>
                        </button>
                        <button className="view-detail-button" onClick={() => setSelectedFare(firstFare)}>Chi tiết
                        </button>
                    </div>
                </div>
            </div>
            {showFares && (<div className="fares-box grid">
                {flight.fare_options?.slice(1).map((fare) => (
                    <div className="fare flex vertical" key={fare.fare_id}>
                        <h1>{fare.name}</h1>
                        <div className="fare-util-box flex horizontal">
                            {fare.baggage.carry_on != "Not included" && (
                                <span><i className="fa-solid fa-suitcase"></i></span>)}
                            {fare.baggage.checked != "Not included" && (
                                <span><i className="fa-solid fa-suitcase-rolling"></i></span>)}
                            {fare.refundable && (<i className="fa-solid fa-hand-holding-dollar"></i>)}
                            {fare.changeable && (<i className="fa-solid fa-rotate"></i>)}
                        </div>
                        <span className="fare-price">{fare.price.toLocaleString("vi-VN")} VNĐ</span>
                        <button className="fare-detail-button" onClick={() => setSelectedFare(fare)}>Chi tiết</button>
                    </div>
                ))}
            </div>)}
            {selectedFare && (
                <div className="fare-popup-overlay flex" onClick={() => setSelectedFare(null)}>
                    <div className="fare-popup" onClick={(e) => e.stopPropagation()}>
                        <div className="fare-popup-content flex vertical">
                            <div className="upper-popup flex horizontal space-between">
                                <h1>Chuyến bay của bạn đến {flight.arrival.city}</h1>
                                <button className="popup-close" onClick={() => setSelectedFare(null)}>
                                    <i className="fa-solid fa-xmark"></i>
                                </button>
                            </div>
                            <FlightRouteDetail departure={flight.departure} arrival={flight.arrival} flight={flight}
                                               fare={selectedFare} duration={flight.duration} stops={flight.stops}
                                               segments={flight.segments}/>
                            {flight.trip_type === "round_trip" && (
                                <FlightRouteDetail departure={flight.return_departure!} arrival={flight.return_arrival!}
                                                   flight={flight}
                                                   fare={selectedFare} duration={flight.return_duration!}
                                                   stops={flight.return_stops ?? 0} segments={flight.return_segments}/>
                            )}
                            <div className="baggage-box fare-info-box grid">
                                <div className="left-box flex vertical">
                                    <h1>Hành lý</h1>
                                    <span>Tổng số lượng hành lý trong gói</span>
                                </div>
                                <div className="right-box flex vertical">
                                    <div className="fare-info-item flex horizontal space-between">
                                        <div className="label-box flex horizontal">
                                            <i className="fa-solid fa-suitcase"></i>
                                            <div className="flex vertical">
                                                <span>Xách tay</span>
                                                <span>{selectedFare.baggage.carry_on}</span>
                                            </div>
                                        </div>
                                        {selectedFare.baggage.carry_on !== "Not included" ? (
                                                <span className="green">Có bao gồm</span>)
                                            : (<span className="red">Không bao gồm</span>)}
                                    </div>
                                    <div className="fare-info-item flex horizontal space-between">
                                        <div className="label-box flex horizontal">
                                            <i className="fa-solid fa-suitcase-rolling"></i>
                                            <div className="flex vertical">
                                                <span>Hành lý ký gửi</span>
                                                <span>{selectedFare.baggage.checked}</span>
                                            </div>
                                        </div>
                                        {selectedFare.baggage.checked !== "Not included" ? (
                                                <span className="green">Có bao gồm</span>)
                                            : (<span className="red">Không bao gồm</span>)}
                                    </div>
                                </div>
                            </div>
                            <div className="fare-rules-box fare-info-box grid">
                                <div className="left-box flex vertical">
                                    <h1>Chính sách</h1>
                                    <span>Thông tin chính sách hữu dụng</span>
                                </div>
                                <div className="right-box flex vertical">
                                    <div className="fare-info-item flex horizontal">
                                        <i className="fa-solid fa-hand-holding-dollar"></i>
                                        <span>{selectedFare.refundable ? "Được phép hoàn vé" : "Không được hoàn vé"}</span>
                                    </div>
                                    <div className="fare-info-item flex horizontal">
                                        <i className="fa-solid fa-rotate"></i>
                                        <span>{selectedFare.changeable ? "Được phép đổi vé" : "Không được đổi vé"}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="finalize-box flex horizontal space-between">
                                <span>{selectedFare.price.toLocaleString("vi-VN")} VNĐ</span>
                                <button className="popup-confirm" onClick={() => {
                                    navigate("/ct_orderPage", {
                                        state: {type: "flight", flight, selectedFare},
                                    });
                                }}>Tiếp tục
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}