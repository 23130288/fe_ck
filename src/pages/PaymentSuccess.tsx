import "../css/PaymentSuccess.css";
import {useLocation, useNavigate} from "react-router";

import {Link} from "react-router-dom";

export default function PaymentSuccess() {
    const location = useLocation();
    const navigate = useNavigate();

    const data = location.state as any;
    const order = data?.order;

    const bookingData = order?.booking ?? data?.booking;

    const booking = bookingData
        ? {...bookingData, type: order?.type ?? data?.booking?.type ?? bookingData.type}
        : null;

    const total = Number(order?.price ?? data?.total ?? 0);
    const customer = order?.customer ?? data?.customer;

    if (!booking) {
        return (
            <div className="payment-success">
                <div className="container">
                    <h2>Không tìm thấy thông tin chi tiết đơn hàng.</h2>
                    <button onClick={() => navigate("/")}>
                        Về trang chủ
                    </button>
                </div>
            </div>
        );
    }
    const formatPrice = (value: number) =>
        (Number(value) || 0).toLocaleString("vi-VN") + " ₫";

    const renderProduct = () => {
        switch (booking.type) {
            case "flight": {
                const flight = booking.flight;
                const image = flight.airline_logo || order?.picture;
                const fare = booking.selectedFare;
                const quantity = 1;

                return (
                    <div className="product-item">
                        <div className="product-item-title">
                            <img src={image} className="img_Show" alt={flight.airline}/>
                            <div className="product-item-info">
                                <label>{flight.airline}</label>
                                <p>{flight.flight_number}</p>
                                <p>{flight.departure.city} → {flight.arrival.city}</p>
                                <p>Khởi hành: {flight.departure.date} - {flight.departure.time}</p>
                                <p>Đến nơi: {flight.arrival.date} - {flight.arrival.time}</p>
                                <p>Hạng vé: {fare.name}</p>
                                <p>Hạng khoang: {fare.cabin_class}</p>
                            </div>
                        </div>

                        <div className="product-item-more">
                            Đơn giá: <span className="price">{formatPrice(fare.price)}</span>
                        </div>

                        <div className="product-item-quantity">
                            Số lượng: <span className="quantity">{quantity}</span>
                        </div>

                        <div className="product-item-more">
                            Thành tiền: <span className="total">{formatPrice(fare.price * quantity)}</span>
                        </div>
                    </div>
                );
            }

            case "tour": {
                const product = booking.product;
                const image = product.image || product.images?.[0] || product.picture || order?.picture;
                const price = Number(product.price) || 0;

                const passengers = booking.passengers || {
                    adults: 1,
                    teens: 0,
                    kids: 0
                };

                const quantity = passengers.adults + passengers.teens + passengers.kids;

                return (
                    <div className="product-item">
                        <div className="product-item-title">
                            <img src={image} className="img_Show" alt={product.name}/>
                            <div className="product-item-info">
                                <label>{product.name}</label>
                                <p>{product.place}</p>
                                <p>Nơi khởi hành: {product.departure_place}</p>
                                <p>Ngày khởi hành: {booking.departureDate || "Chưa có thông tin"}</p>
                                <p>Thời gian: {product.duration}</p>
                                <p>Người lớn: {passengers.adults}</p>
                                <p>Trẻ vị thành niên: {passengers.teens}</p>
                                <p>Trẻ em: {passengers.kids}</p>
                            </div>
                        </div>

                        <div className="product-item-more">
                            Đơn giá: <span className="price">{formatPrice(price)}</span>
                        </div>

                        <div className="product-item-quantity">
                            Số lượng: <span className="quantity">{quantity}</span>
                        </div>

                        <div className="product-item-more">
                            Thành tiền: <span className="total">{formatPrice(price * quantity)}</span>
                        </div>
                    </div>
                );
            }

            case "hotel": {
                const product = booking.product;
                const roomList = booking.roomList || [];
                const image = product.image || product.images?.[0] || product.picture || order?.picture;

                return (
                    <>
                        {roomList.map((room: {
                            id: string | number;
                            name: string;
                            image?: string;
                            price: number;
                            quantity: number;
                            total: number;
                        }) => (<div className="product-item" key={room.id}>
                                <div className="product-item-title">
                                    <img src={room.image || image} className="img_Show" alt={room.name}/>

                                    <div className="product-item-info">
                                        <label>{product.name}</label>
                                        <p>{room.name}</p>
                                        <p>{product.place}, {product.city}, {product.country}</p>
                                        <p>Nhận
                                            phòng: {booking.checkIn || booking.bookingDates?.checkIn || "Chưa có thông tin"}</p>
                                        <p>Trả
                                            phòng: {booking.checkOut || booking.bookingDates?.checkOut || "Chưa có thông tin"}</p>
                                    </div>
                                </div>

                                <div className="product-item-more">
                                    Đơn giá: <span className="price">{formatPrice(room.price)}</span>
                                </div>

                                <div className="product-item-quantity">
                                    Số lượng: <span className="quantity">{room.quantity}</span>
                                </div>

                                <div className="product-item-more">
                                    Thành tiền: <span className="total">{formatPrice(room.total)}</span>
                                </div>
                            </div>
                        ))}
                    </>
                );
            }

            case "attraction": {
                const product = booking.product;
                const image = product.image || product.images?.[0] || product.picture || order?.picture;

                const ticket = booking.ticket;
                const passengers = booking.passengers;

                const quantity = passengers.adults + passengers.teens + passengers.kids;
                const price = Number(ticket.price) || 0;

                return (
                    <div className="product-item">
                        <div className="product-item-title">
                            <img src={image} className="img_Show" alt={product.name}/>
                            <div className="product-item-info">
                                <label>{product.name}</label>
                                <p>{product.place}</p>
                                <p>Loại vé: {ticket.name}</p>
                                <p>Ngày tham quan: {booking.selectedDate}</p>
                                <p>Khung giờ: {booking.selectedTime || "Chưa chọn"}</p>
                                <p>Người lớn: {passengers.adults}</p>
                                <p>Thanh thiếu niên: {passengers.teens}</p>
                                <p>Trẻ em: {passengers.kids}</p>
                            </div>
                        </div>

                        <div className="product-item-more">
                            Đơn giá: <span className="price">{formatPrice(price)}</span>
                        </div>

                        <div className="product-item-quantity">
                            Số lượng: <span className="quantity">{quantity}</span>
                        </div>

                        <div className="product-item-more">
                            Thành tiền: <span className="total">{formatPrice(price * quantity)}</span>
                        </div>
                    </div>
                );
            }
        }
    };

    return (
        <div className="payment-success">
            <div className="container">

                <div className="steps">
                    <div className="step completed">
                        <span className="step_num">✓</span>
                        <span>Bạn chọn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step completed">
                        <span className="step_num">✓</span>
                        <span>Chi tiết về bạn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step completed">
                        <span className="step_num">✓</span>
                        <span>Hoàn tất đặt vé</span>
                    </div>
                </div>

                <h2 className="thanks-message">
                    Cảm ơn bạn đã đặt dịch vụ
                </h2>

                <div className="customer-info">
                    <p className="customer-name">{customer ? `${customer.lastName || ""} ${customer.firstName || ""}` : "Chưa có thông tin khách hàng"}</p>
                    {customer && (
                        <>
                            <p>Email: {customer.email || "Chưa có thông tin"}</p>
                            <p>Số điện thoại: {customer.phone || "Chưa có thông tin"}</p>
                            <p>Địa chỉ: {customer.address || "Chưa có thông tin"}</p>
                            <p>Quốc tịch: {customer.nationality || "Không có thông tin"}</p>
                            {customer.specialRequest && (<p>Yêu cầu đặc biệt: {customer.specialRequest}</p>)}
                        </>
                    )}
                </div>

                <div className="order-info">
                    <h3>Thông tin đơn hàng</h3>
                    <p>
                        <span>Mã đơn hàng</span>
                        <span className="order-code">{order?.code || "Chưa có mã đơn hàng"}</span>
                    </p>

                    <p>
                        <span>Ngày đặt</span>
                        <span>{order?.date || "Không có thông tin"}</span>
                    </p>

                    <p>
                        <span>Trạng thái</span>
                        <span className="order-status">{order?.status || "Chờ xác nhận"}</span>
                    </p>

                    <div className="order-total">
                        <span>Tổng thanh toán</span>
                        <p>{formatPrice(total)}</p>
                    </div>
                </div>

                <div className="product-info">
                    <h3>Chi tiết sản phẩm</h3>

                    <div className="container-product-items">
                        {renderProduct()}
                    </div>

                    <div className="container-product-price">
                        <div className="container-price" id="final-price">
                            <label className="title">Tổng thanh toán:</label>
                            <label className="price">{formatPrice(total)}</label>
                        </div>

                        <div className="container-status">
                            <label className="title">
                                Trạng thái đơn hàng: {order?.status || "Chờ xác nhận"}
                            </label>
                        </div>
                    </div>
                </div>

                <div id="form-input-info">
                    <Link to="/" className="back-home">
                        QUAY LẠI TRANG CHỦ
                    </Link>
                </div>
            </div>
        </div>
    );
}
