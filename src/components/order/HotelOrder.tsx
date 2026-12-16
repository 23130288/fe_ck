import type {BookingState} from "../../pages/Ct_Order";

type Props = {
    booking: Extract<BookingState, { type: "hotel" }>;
    formatPrice: (value: number) => string;
};

export default function HotelOrder({booking, formatPrice}: Props) {
    const product = booking.product;

    const roomList = booking.roomList || [];
    const totalRooms = booking.totalRooms || 0;
    const hotelTotalPrice = booking.totalPrice || 0;

    return (
        <>
            <div className="left_block">
                <img className="hotel_img" src={product.image || product.images?.[0]} alt={product.name}/>
                <div className="left_block_conten">
                    <h1>{product.name}</h1>
                    <p className="hotel_address">{product.place}, {product.city}, {product.country}</p>
                    <div className="hotel_rating">
                        <p className="rating_number">{product.reviewPoints}</p>
                        <span>{product.reviewNumbers} đánh giá</span>
                    </div>
                    <p>{product.description}</p>
                </div>
            </div>

            <div className="left_block">
                <div className="left_block_conten">
                    <h1>Chi tiết đặt phòng của bạn</h1>
                    <div className="booking-dates">
                        <p>
                            <span>Ngày nhận phòng:</span> {booking.bookingDates.checkIn}
                        </p>
                        <p>
                            <span>Ngày trả phòng:</span> {booking.bookingDates.checkOut}
                        </p>
                    </div>
                    <div className="all_room">
                        <h2>{totalRooms} phòng đã chọn</h2>
                        {roomList.map((room) => (
                            <div className="room_item" key={room.id}>
                                <img className="hotel_img" src={room.image} alt={room.name}/>
                                <div className="left_block_conten">
                                    <h1>{room.name}</h1>
                                    <p>Giá mỗi phòng: {formatPrice(room.price)}</p>
                                    <p>Số lượng: {room.quantity} phòng</p>
                                    <div className="amenities-box flex horizontal">
                                        {product.amenities?.map(
                                            (amenity: string, index: number) => (
                                                <div className="amenity" key={index}>
                                                    <i className="fa-solid fa-check"></i>
                                                    <span>{amenity}</span>
                                                </div>
                                            )
                                        )}
                                    </div>
                                    <div className="room_total">
                                        <span>Thành tiền</span>
                                        <h2>{formatPrice(room.total)}</h2>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="total-price-box">
                            <h2>Tổng thanh toán: {formatPrice(hotelTotalPrice)}</h2>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}