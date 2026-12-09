import type { BookingState } from "../../pages/Ct_Order";

type Props = {
    booking: Extract<BookingState, { type: "flight" }>;
    formatPrice: (value: number) => string;
};

export default function FlightOrder({booking, formatPrice}: Props) {
    const flight = booking.flight;
    const fare = booking.selectedFare;

    const passengerCount = 1;
    const total = Number(fare.price) * passengerCount;

    return (
        <>
            <div className="flight_left_sec">
                <div className="left_block flight_summary">
                    <div className="left_block_conten">
                        <div className="flight_airline">
                            <img src={flight.airline_logo} alt={flight.airline}/>
                            <div>
                                <h1>{flight.airline}</h1>
                                <span>{flight.flight_number}</span>
                            </div>
                        </div>

                        <h2 className="flight_route">{flight.departure.city} → {flight.arrival.city}</h2>
                        <div className="flight_timeline">
                            <div className="flight_timeline_item">
                                <div className="flight_timeline_marker"></div>
                                <div className="flight_timeline_content">
                                    <h3>{flight.departure.time}</h3>
                                    <p>{flight.departure.date}</p>
                                    <span>{flight.departure.airport}</span>
                                    <span>{flight.departure.city} ({flight.departure.airport_code})</span>
                                </div>
                            </div>

                            <div className="flight_duration">
                                <div className="flight_timeline_line"></div>
                                <span>✈ {flight.duration}</span>
                                <p>{flight.stops === 0 ? "Bay thẳng" : `${flight.stops} điểm dừng`}</p>
                            </div>

                            <div className="flight_timeline_item">
                                <div className="flight_timeline_marker"></div>
                                <div className="flight_timeline_content">
                                    <h3>{flight.arrival.time}</h3>
                                    <p>{flight.arrival.date}</p>
                                    <span>{flight.arrival.airport}</span>
                                    <span>{flight.arrival.city} ({flight.arrival.airport_code})</span>
                                </div>
                            </div>
                        </div>

                        <div className="flight_extra">
                            <h3>Hành lý</h3>
                            <div className="flight_extra_item">
                                <span>Hành lý xách tay</span>
                                <span>{fare.baggage.carry_on}</span>
                            </div>

                            <div className="flight_extra_item">
                                <span>Hành lý ký gửi</span>
                                <span>{fare.baggage.checked}</span>
                            </div>
                        </div>

                        <div className="flight_extra">
                            <h3>Chính sách vé</h3>
                            <div className="flight_extra_item">
                                <span>Đổi vé</span>
                                <span>{fare.changeable ? "Được phép" : "Không được phép"}</span>
                            </div>

                            <div className="flight_extra_item">
                                <span>Hoàn vé</span>
                                <span>{fare.refundable ? "Được phép" : "Không được phép"}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="left_block">
                    <div className="left_block_conten">
                        <h1>Chi tiết vé máy bay</h1>
                        <h2>{fare.name}</h2>
                        <p>Hạng khoang: {fare.cabin_class}</p>
                        <p>Giá vé: {formatPrice(fare.price)}</p>
                        <p>Số hành khách: {passengerCount}</p>
                        <div className="flight_total">
                            <span>Tổng tiền:</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}