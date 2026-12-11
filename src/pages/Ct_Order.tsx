import "../css/ct_Order.css";

import {useLocation, useNavigate} from "react-router";
import {useEffect, useState} from "react";
import type {FormEvent} from "react";

import {onAuthStateChanged} from "firebase/auth";
import {doc, getDoc} from "firebase/firestore";
import {auth, db} from "../firebase";

import FlightOrder from "../components/order/FlightOrder";
import TourOrder from "../components/order/TourOrder";
import HotelOrder from "../components/order/HotelOrder";
import AttractionOrder from "../components/order/AttractionOrder";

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
} | {
    type: "attraction";
    product: any;
    ticket: any;
    selectedDate: string;
    selectedTime?: string;
    passengers: {
        adults: number;
        teens: number;
        kids: number;
    };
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
    const navigate = useNavigate();

    const booking = location.state as BookingState | null;

    const [user, setUser] = useState<User | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        let requestId = 0;

        const unsubscribe = onAuthStateChanged(
            auth,
            currentUser => {
                const currentRequestId = ++requestId;
                setUser(null);
                setError("");

                if (!currentUser) return;

                void getDoc(doc(db, "users", currentUser.uid))
                    .then(userSnapshot => {
                        if (!active || currentRequestId !== requestId) return;

                        if (!userSnapshot.exists()) {
                            setError("Không có hồ sơ người dùng");
                            return;
                        }

                        setUser({
                            ...userSnapshot.data() as User,
                            email: currentUser.email ?? ""
                        });
                    })
                    .catch(profileError => {
                        if (!active || currentRequestId !== requestId) return;
                        setError(profileError instanceof Error
                            ? profileError.message
                            : "Không thể tải hồ sơ người dùng"
                        );
                    });
            },
            authError => {
                if (!active) return;
                setError(authError.message);
            }
        );

        return () => {
            active = false;
            unsubscribe();
        };
    }, []);

    if (error) {
        return (
            <div className="container">
                <h2>{error}</h2>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="container">
                <h2>Đang tải thông tin người dùng...</h2>
            </div>
        );
    }

    if (!booking || (booking.type === "flight" ? !booking.flight || !booking.selectedFare : booking.type === "attraction" ? !booking.product || !booking.ticket : !booking.product)) {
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

        case "attraction": {
            const passengers = booking.passengers;
            const passengerCount = passengers.adults + passengers.teens + passengers.kids;
            total = (Number(booking.ticket.price) || 0) * passengerCount;
            break;
        }
    }

    const handleContinue = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        navigate("/payment-success", {
            state: {
                booking,
                user,
                total,
                customer: {
                    lastName: formData.get("lastName"),
                    firstName: formData.get("firstName"),
                    email: formData.get("email"),
                    phone: formData.get("phone"),
                    address: formData.get("address"),
                    nationality: formData.get("nationality"),
                    specialRequest: formData.get("specialRequest")
                }
            }
        });
    };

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
                            case "attraction":
                                return (
                                    <AttractionOrder booking={booking} formatPrice={formatPrice}/>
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

                        <form className="guest_form" onSubmit={handleContinue}>
                            <div className="form_row">
                                <div className="form_group">
                                    <label>Họ và tên đệm <span className="required">*</span></label>
                                    <input type="text" name="lastName" defaultValue={lastName} required/>
                                </div>
                                <div className="form_group">
                                    <label>Tên <span className="required">*</span></label>
                                    <input type="text" name="firstName" defaultValue={firstName} required/>
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group">
                                    <label>Email <span className="required">*</span></label>
                                    <input type="email" name="email" defaultValue={user.email} required/>
                                </div>

                                <div className="form_group">
                                    <label>Số điện thoại <span className="required">*</span></label>
                                    <input type="tel" name="phone" defaultValue={user.phone} required/>
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group">
                                    <label>Địa chỉ <span className="required">*</span></label>
                                    <input type="text" name="address" defaultValue={user.address} required/>
                                </div>
                                <div className="form_group">
                                    <label>Quốc tịch</label>
                                    <input type="text" name="nationality" defaultValue={user.nationality}/>
                                </div>
                            </div>

                            <div className="form_group">
                                <label>Yêu cầu đặc biệt (không bắt buộc)</label>
                                <textarea name="specialRequest" rows={4} placeholder="Nhập yêu cầu của bạn tại đây..."/>
                            </div>

                            <div className="form_group">
                                <div className="booking_submit">
                                    <div className="booking_submit_info">
                                        <span>Tổng thanh toán</span>
                                        <p>{formatPrice(total)}</p>
                                    </div>
                                    <button type="submit">Tiếp tục</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}