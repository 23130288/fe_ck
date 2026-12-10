import type { BookingState } from "../../pages/Ct_Order";

type Props = {
    booking: Extract<BookingState, { type: "tour" }>;
    formatPrice: (value: number) => string;
};
export default function TourOrder({booking, formatPrice}: Props) {
    const product = booking.product;

    const productImage = product.image || product.images?.[0];
    const price = Number(product.price) || 0;

    const passengers = booking.passengers || {
        adults: 1,
        teens: 0,
        kids: 0
    };

    const passengerCount = passengers.adults + passengers.teens + passengers.kids;
    const total = price * passengerCount;

    return (
        <>
            <div className="left_block">
                <img className="hotel_img" src={productImage} alt={product.name}/>
                <div className="left_block_conten">
                    <h1>{product.name}</h1>
                    <p className="hotel_address">{product.place}</p>
                    <p className="hotel_location">Nơi khởi hành: {product.departure_place}</p>

                    <div className="hotel_rating">
                        <p className="rating_number">{product.reviewPoints}</p>
                        <span>{product.reviewNumbers} đánh giá</span>
                    </div>
                    <p>{product.description}</p>
                </div>
            </div>

            <div className="left_block">
                <div className="left_block_conten">
                    <h1>Chi tiết chuyến đi của bạn</h1>
                    <div className="booking_dates">
                        <div className="booking_date_item">
                            <span>Ngày khởi hành</span>
                            <h3>{booking.departureDate}</h3>
                        </div>

                        <div className="booking_date_item">
                            <span>Thời gian</span>
                            <h3>{product.duration}</h3>
                        </div>
                    </div>

                    <div className="all_room">
                        <h2>{passengerCount} hành khách</h2>
                        <p>Người lớn: {passengers.adults}</p>
                        <p>Trẻ vị thành niên: {passengers.teens}</p>
                        <p>Trẻ em: {passengers.kids}</p>
                        <p>Giá mỗi người: {formatPrice(price)}</p>
                        <p>Tổng tiền: {formatPrice(total)}</p>
                    </div>
                </div>
            </div>

            <div className="left_block">
                <div className="left_block_conten">
                    <h1>Lịch trình Tour</h1>
                    {product.schedule?.map((day: any, index: number) => (
                        <div key={index}>
                            <h3>Ngày {day.day}: {day.title}</h3>
                            {day.activities?.map(
                                (activity: string, i: number) => (
                                    <p key={i}>• {activity}</p>
                                )
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {product.included && (
                <div className="left_block">
                    <div className="left_block_conten">
                        <h1>Dịch vụ bao gồm</h1>
                        {product.included.map(
                            (item: string, index: number) => (
                                <p key={index}>✓ {item}</p>
                            )
                        )}
                    </div>
                </div>
            )}

            {product.excluded && (
                <div className="left_block">
                    <div className="left_block_conten">
                        <h1>Chi phí không bao gồm</h1>
                        {product.excluded.map(
                            (item: string, index: number) => (
                                <p key={index}>• {item}</p>
                            )
                        )}
                    </div>
                </div>
            )}
        </>
    );
}