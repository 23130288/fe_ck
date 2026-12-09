import "../css/ct_Order.css";
import { useLocation } from "react-router";

import FlightOrder from "../components/order/FlightOrder";
import TourOrder from "../components/order/TourOrder";
import HotelOrder from "../components/order/HotelOrder";

export type BookingState =
    | {
    type: "flight";
    flight: any;
    selectedFare: any;
}
    | {
    type: "tour";
    product: any;
    departureDate?: string;

    passengers?: {
        adults: number;
        teens: number;
        kids: number;
    };
}
    | {
    type: "hotel";
    product: any;
    roomList?: {
        id: number;
        name: string;
        image: string;
        price: number;
        quantity: number;
        total: number;
    }[];
    totalRooms?: number;
    totalPrice?: number;
    checkIn?: string;
    checkOut?: string;
    rooms?: number;
};

export type User = {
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

export const formatPrice = (value: number) =>
    value.toLocaleString("vi-VN") + " ₫";

export default function Ct_OrderPage() {
    const location = useLocation();
    const booking = location.state as BookingState | null;
    const storedUser = sessionStorage.getItem("userInfo");
    const user: User | null = storedUser ? JSON.parse(storedUser) : null;
    if (!user) {
        return (
            <div className="container">
                <h2>Vui lòng đăng nhập để tiếp tục đặt hàng.</h2>
            </div>
        );
    }

    if (!booking || (booking.type === "flight" ? !booking.flight || !booking.selectedFare : !booking.product)) {
        return (
            <div className="container">
                <h2>Không tìm thấy thông tin đặt hàng.</h2>
                <p>Vui lòng quay lại trang sản phẩm và thực hiện đặt hàng.</p>
            </div>
        );
    }

    const nameParts = (user.fullName || "").trim().split(/\s+/).filter(Boolean);
    const firstName = nameParts.pop() || "";
    const lastName = nameParts.join(" ");
    let total = 0;

    switch (booking.type) {
        case "flight":
            total = Number(booking.selectedFare.price) || 0;
            break;

        case "tour": {
            const passengers = booking.passengers || {
                adults: 1,
                teens: 0,
                kids: 0
            };
            const passengerCount = passengers.adults + passengers.teens + passengers.kids;
            total = (Number(booking.product.price) || 0) * passengerCount;
            break;
        }

        case "hotel":
            total = Number(booking.totalPrice) || 0;
            break;
    }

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
                    {(() => {
                        switch (booking.type) {
                            case "flight":
                                return (
                                    <FlightOrder booking={booking} formatPrice={formatPrice}/>
                                );
                            case "tour":
                                return (
                                    <TourOrder booking={booking} formatPrice={formatPrice}/>
                                );
                            case "hotel":
                                return (
                                    <HotelOrder booking={booking} formatPrice={formatPrice}/>
                                );
                        }
                    })()}
                </div>

                <div className="right_sec">
                    <div className="right_block">
                        <div className="logged_in_card">
                            <img
                                src={user.avatar || "/images/default-avatar.png"}
                                alt="Ảnh đại diện"
                            />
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
                                    <label>Họ và tên đệm <span className="required">*</span></label>
                                    <input type="text" defaultValue={lastName} required />
                                </div>
                                <div className="form_group">
                                    <label>Tên <span className="required">*</span></label>
                                    <input type="text" defaultValue={firstName} required />
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group">
                                    <label>Email <span className="required">*</span></label>
                                    <input type="email" defaultValue={user.email} required />
                                </div>
                                <div className="form_group">
                                    <label>Số điện thoại <span className="required">*</span></label>
                                    <input type="tel" defaultValue={user.phone} required />
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group">
                                    <label>Địa chỉ <span className="required">*</span></label>
                                    <input type="text" defaultValue={user.address} required />
                                </div>
                                <div className="form_group">
                                    <label>Quốc tịch</label>
                                    <input type="text" defaultValue={user.nationality} />
                                </div>
                            </div>

                            <div className="form_group">
                                <label>Yêu cầu đặc biệt (không bắt buộc)</label>
                                <textarea rows={4} placeholder="Nhập yêu cầu của bạn tại đây..." />
                            </div>

                            <div className="form_group">
                                <div className="booking_submit">
                                    <div className="booking_submit_info">
                                        <span>Tổng thanh toán</span>
                                        <p>{formatPrice(total)}</p>
                                    </div>
                                    <button type="button">Tiếp tục</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}