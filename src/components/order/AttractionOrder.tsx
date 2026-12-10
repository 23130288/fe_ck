import type {BookingState} from "../../pages/Ct_Order";

type Props = {
    booking: Extract<BookingState, { type: "attraction" }>;
    formatPrice: (value: number) => string;
};

export default function AttractionOrder({booking, formatPrice}: Props) {
    const {product, ticket, selectedDate, selectedTime, passengers} = booking;
    const passengerCount = passengers.adults + passengers.teens + passengers.kids;
    const total = (Number(ticket.price) || 0) * passengerCount;

    return (
        <>
            <div className="attraction_left_sec">
                <div className="left_block attraction_summary">
                    <div className="left_block_conten">
                        <img className="hotel_img" src={product.image} alt={product.name}/>
                        <h1>{product.name}</h1>
                        <p>{product.place}</p>

                        <h2>Thông tin tham quan</h2>
                        <p>Ngày tham quan: {selectedDate}</p>
                        <p>Khung giờ: {selectedTime || "Chưa chọn"}</p>

                        <h2>Thông tin vé</h2>
                        <p>Loại vé: {ticket.name}</p>
                        <p>Mô tả: {ticket.description}</p>
                        <p>Quyền
                            lợi: {ticket.benefits?.length > 0 ? ticket.benefits.join(", ") : "Không có thông tin"}</p>
                        <p>Đơn giá: {formatPrice(Number(ticket.price) || 0)}</p>
                    </div>
                </div>

                <div className="left_block">
                    <div className="left_block_conten">
                        <h1>Chi tiết vé tham quan</h1>
                        <div className="attraction_extra">
                            <h3>Số lượng khách</h3>
                            <div className="attraction_extra_item">
                                <span>{passengers.adults}</span>
                                <span> - Người lớn</span>
                            </div>

                            <div className="attraction_extra_item">
                                <span>{passengers.teens}</span>
                                <span> - Thanh thiếu niên</span>
                            </div>

                            <div className="attraction_extra_item">
                                <span>{passengers.kids}</span>
                                <span> - Trẻ em</span>
                            </div>

                            <div className="attraction_extra_item">
                                <span>Tổng hành khách: </span>
                                <span>{passengerCount}</span>
                            </div>
                        </div>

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