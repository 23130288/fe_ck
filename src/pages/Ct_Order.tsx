import "../css/ct_Order.css";
import {useLocation} from "react-router";

type BookingState = {
    type: "tour" | "hotel" | "flight";
    product?: any;

    flight?: any;
    selectedFare?: any;

    departureDate?: string;

    passengers?: {
        adults: number;
        teens: number;
        kids: number;
    };

    roomList?: HotelRoom[];
    totalRooms?: number;
    totalPrice?: number;
    checkIn?: string;
    checkOut?: string;
    rooms?: number;
};

type HotelRoom = {
    id: number;
    name: string;
    image: string;
    price: number;
    quantity: number;
    total: number;
};

type User = {
    address: string;
    avatar: string;
    birthDate: any;
    displayName: string;
    email: string;
    emailVerified: boolean;
    fullName: string;
    gender: string;
    id: number;
    nationality: string;
    passport: {
        expiryDate: any;
        issueDate: any;
        issuingCountry: string;
        passportNumber: string;
    };
    phone: string;
    username: string;
};

export default function Ct_OrderPage() {
    const storedUser = sessionStorage.getItem("userInfo");
    const user: User | null = storedUser ? JSON.parse(storedUser) : null;
    if (!user) {
        return (
            <div className="container">
                <h2>Vui lòng đăng nhập để tiếp tục đặt tour.</h2>
            </div>
        );
    }

    const location = useLocation();
    const booking = location.state as BookingState | null;

    if (!booking || (booking.type === "flight" ? !booking.flight : !booking.product)) {
        return (
            <div className="container">
                <h2>Không tìm thấy thông tin đặt hàng.</h2>
                <p>Vui lòng quay lại trang sản phẩm và thực hiện đặt hàng.</p>
            </div>
        );
    }

    const {type, product} = booking;

    const productImage = product?.image || product?.images?.[0];
    const price = Number(product?.price) || 0;

    const formatPrice = (value: number) =>
        value.toLocaleString("vi-VN") + " ₫";

    const roomList = booking.roomList || [];
    const totalRooms = booking.totalRooms || 0;
    const hotelTotalPrice = booking.totalPrice || 0;

    const fullName = user.fullName || "";
    const nameParts = fullName.trim().split(/\s+/).filter(Boolean);

    const firstName = nameParts.pop() || "";
    const lastName = nameParts.join(" ");


    if (type === "flight") {
        const flight = booking.flight;
        const fare = booking.selectedFare;

        const passengerCount = 1;
        const total = Number(fare.price) * passengerCount;

        return (
            <div className="container">

                <div className="steps">
                    <div className="step completed">
                        <span className="step_num">✓</span>
                        <span>Bạn chọn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step active">
                        <span className="step_num">2</span>
                        <span>Chi tiết về bạn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step">
                        <span className="step_num">3</span>
                        <span>Hoàn tất đặt vé</span>
                    </div>
                </div>

                <div className="ct_order_container">
                    <div className="left_sec">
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

                                    <h2 className="flight_route">
                                        {flight.departure.city} → {flight.arrival.city}
                                    </h2>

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
                    </div>

                    <div className="right_sec">
                        <div className="right_block">
                            <div className="logged_in_card">
                                <img src={user.avatar || "/images/default-avatar.png"} alt="Ảnh đại diện"/>
                                <div className="logged_in_info">
                                    <h2>Bạn đã được đăng nhập</h2>
                                    <p>{user.displayName}</p>
                                </div>
                            </div>
                        </div>

                        <div className="right_block">
                            <h2>Thông tin người đặt vé</h2>
                            <div className="guest_form">
                                <div className="form_row">
                                    <div className="form_group">
                                        <label>Họ và tên đệm *</label>
                                        <input type="text" defaultValue={lastName} required/>
                                    </div>

                                    <div className="form_group">
                                        <label>Tên *</label>
                                        <input type="text" defaultValue={firstName} required/>
                                    </div>
                                </div>

                                <div className="form_row">
                                    <div className="form_group">
                                        <label>Email *</label>
                                        <input type="email" defaultValue={user.email} required/>
                                    </div>

                                    <div className="form_group">
                                        <label>Số điện thoại *</label>
                                        <input type="tel" defaultValue={user.phone} required/>
                                    </div>
                                </div>

                                <div className="form_group">
                                    <label>Quốc tịch</label>
                                    <input type="text" defaultValue={user.nationality}/>
                                </div>

                                <div className="form_group">
                                    <label>Yêu cầu đặc biệt</label>
                                    <textarea rows={4} placeholder="Nhập yêu cầu của bạn..."/>
                                </div>

                                <div className="booking_submit">
                                    <div className="booking_submit_info">
                                        <span>Tổng thanh toán</span>
                                        <p>{formatPrice(total)}</p>
                                    </div>

                                    <button type="button">
                                        Tiếp tục
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (type === "tour") {
        const passengers = booking.passengers || {
            adults: 1,
            teens: 0,
            kids: 0
        };

        const passengerCount =
            passengers.adults + passengers.teens + passengers.kids;

        const total = price * passengerCount;

        return (
            <div className="container">

                <div className="steps">
                    <div className="step completed">
                        <span className="step_num">✓</span>
                        <span>Bạn chọn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step active">
                        <span className="step_num">2</span>
                        <span>Chi tiết về bạn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step">
                        <span className="step_num">3</span>
                        <span>Hoàn tất đặt tour</span>
                    </div>
                </div>

                <div className="ct_order_container">
                    <div className="left_sec">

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

                                        {day.activities?.map((activity: string, i: number) => (
                                            <p key={i}>• {activity}</p>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {product.included && (
                            <div className="left_block">
                                <div className="left_block_conten">
                                    <h1>Dịch vụ bao gồm</h1>

                                    {product.included.map((item: string, index: number) => (
                                        <p key={index}>✓ {item}</p>
                                    ))}
                                </div>
                            </div>
                        )}

                        {product.excluded && (
                            <div className="left_block">
                                <div className="left_block_conten">
                                    <h1>Chi phí không bao gồm</h1>

                                    {product.excluded.map((item: string, index: number) => (
                                        <p key={index}>• {item}</p>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="right_sec">
                        <div className="right_block">
                            <div className="logged_in_card">
                                <img src={user.avatar || "/images/default-avatar.png"} alt="Ảnh đại diện"/>
                                <div className="logged_in_info">
                                    <h2>Bạn đã được đăng nhập</h2>
                                    <p>{user.displayName}</p>
                                </div>
                            </div>
                        </div>

                        <div className="right_block">
                            <h2>Nhập thông tin chi tiết của bạn</h2>
                            <div className="guest_form">
                                <div className="form_row">
                                    <div className="form_group">
                                        <label>
                                            Họ và tên đệm <span className="required">*</span>
                                        </label>
                                        <input type="text" defaultValue={lastName} placeholder="Nhập họ và tên đệm"
                                               required/>
                                    </div>

                                    <div className="form_group">
                                        <label>
                                            Tên <span className="required">*</span>
                                        </label>
                                        <input type="text" defaultValue={firstName} placeholder="Nhập tên" required/>
                                    </div>
                                </div>

                                <div className="form_row">
                                    <div className="form_group">
                                        <label>
                                            Email <span className="required">*</span>
                                        </label>
                                        <input type="email" defaultValue={user.email} required/>
                                    </div>

                                    <div className="form_group">
                                        <label>
                                            Số điện thoại <span className="required">*</span>
                                        </label>
                                        <input type="tel" defaultValue={user.phone} required/>
                                    </div>
                                </div>

                                <div className="form_row">
                                    <div className="form_group">
                                        <label>
                                            Địa chỉ <span className="required">*</span>
                                        </label>
                                        <input type="text" defaultValue={user.address} required/>
                                    </div>

                                    <div className="form_group">
                                        <label>Quốc tịch</label>
                                        <input type="text" defaultValue={user.nationality}/>
                                    </div>
                                </div>

                                <div className="form_group">
                                    <label>Yêu cầu đặc biệt (không bắt buộc)</label>
                                    <textarea rows={4} placeholder="Nhập yêu cầu của bạn tại đây..."/>
                                </div>
                                <div className="form_group">
                                    <div className="booking_submit">
                                        <div className="booking_submit_info">
                                            <span>Tổng thanh toán</span>
                                            <p>{formatPrice(total)}</p>
                                        </div>

                                        <button type="button">
                                            Tiếp tục
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        );
    }

    if (type === "hotel") {
        return (
            <div className="container">
                <div className="steps">
                    <div className="step completed">
                        <span className="step_num">✓</span>
                        <span>Bạn chọn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step active">
                        <span className="step_num">2</span>
                        <span>Chi tiết về bạn</span>
                    </div>

                    <div className="line"></div>

                    <div className="step">
                        <span className="step_num">3</span>
                        <span>Hoàn tất đặt phòng</span>
                    </div>
                </div>

                <div className="ct_order_container">
                    <div className="left_sec">
                        <div className="left_block">
                            <img className="hotel_img" src={product.image} alt={product.name}/>
                            <div className="left_block_conten">
                                <h1>{product.name}</h1>
                                <p className="hotel_address">
                                    {product.place}, {product.city}, {product.country}
                                </p>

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

                                <div className="all_room">
                                    <h2>{totalRooms} phòng đã chọn</h2>

                                    {roomList.map((room) => (
                                        <div className="room_item" key={room.id}>
                                            <img
                                                className="hotel_img"
                                                src={room.image}
                                                alt={room.name}
                                            />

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

                    </div>

                    <div className="right_sec">
                        <div className="right_block">
                            <div className="logged_in_card">
                                <img src={user.avatar || "/images/default-avatar.png"} alt="Ảnh đại diện"/>
                                <div className="logged_in_info">
                                    <h2>Bạn đã được đăng nhập</h2>
                                    <p>{user.displayName}</p>
                                </div>
                            </div>
                        </div>

                        <div className="right_block">
                            <h2>Nhập thông tin chi tiết của bạn</h2>
                            <div className="guest_form">
                                <div className="form_row">
                                    <div className="form_group">
                                        <label>
                                            Họ và tên đệm <span className="required">*</span>
                                        </label>
                                        <input type="text" defaultValue={lastName} placeholder="Nhập họ và tên đệm"
                                               required/>
                                    </div>

                                    <div className="form_group">
                                        <label>
                                            Tên <span className="required">*</span>
                                        </label>
                                        <input type="text" defaultValue={firstName} placeholder="Nhập tên"
                                               required/>
                                    </div>
                                </div>

                                <div className="form_row">
                                    <div className="form_group">
                                        <label>
                                            Email <span className="required">*</span>
                                        </label>
                                        <input type="email" defaultValue={user.email} required/>
                                    </div>

                                    <div className="form_group">
                                        <label>
                                            Số điện thoại <span className="required">*</span>
                                        </label>
                                        <input type="tel" defaultValue={user.phone} required/>
                                    </div>
                                </div>

                                <div className="form_row">
                                    <div className="form_group">
                                        <label>
                                            Địa chỉ <span className="required">*</span>
                                        </label>
                                        <input type="text" defaultValue={user.address} required/>
                                    </div>

                                    <div className="form_group">
                                        <label>Quốc tịch</label>
                                        <input type="text" defaultValue={user.nationality}/>
                                    </div>
                                </div>

                                <div className="form_group">
                                    <label>Yêu cầu đặc biệt (không bắt buộc)</label>
                                    <textarea rows={4} placeholder="Nhập yêu cầu của bạn tại đây..."/>
                                </div>
                                <div className="form_group">
                                    <div className="booking_submit">
                                        <div className="booking_submit_info">
                                            <span>Tổng thanh toán</span>
                                            <p>{formatPrice(hotelTotalPrice)}</p>
                                        </div>

                                        <button type="button">
                                            Tiếp tục
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>Loại đặt hàng không hợp lệ.</h2>
        </div>
    );
}