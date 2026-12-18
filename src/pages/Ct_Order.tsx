import "../css/ct_Order.css";

import { useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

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
    bookingDates: {
        checkIn: string;
        checkOut: string;
    };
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

type CtOrderRouteState = BookingState | {
    booking: BookingState;
    walletBalance: number;
};

export default function Ct_OrderPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const routeState = location.state as CtOrderRouteState | null;
    const booking = routeState && "booking" in routeState ? routeState.booking : routeState;
    const startingWalletBalance = routeState && "walletBalance" in routeState
        ? routeState.walletBalance
        : 750000;
    const [user, setUser] = useState<User | null>(null);
    const [error, setError] = useState("");

    const [walletBalance] = useState(startingWalletBalance);
    const [paymentMethod, setPaymentMethod] = useState<"wallet" | "direct" | "visa" | "">("wallet");
    const [showWalletWarning, setShowWalletWarning] = useState(false);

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

        if (!paymentMethod) {
            alert("Vui lòng chọn phương thức thanh toán.");
            return;
        }

        if (paymentMethod === "wallet" && walletBalance < total) {
            setShowWalletWarning(true);
            return;
        }

        const formData = new FormData(e.currentTarget);

        const order = {
            code: "ORD" + Date.now(),
            date: new Date().toLocaleString("vi-VN"),
            status: "Chờ xác nhận",
            type: booking.type,
            booking,
            price: total,
            customer: {
                lastName: formData.get("lastName"),
                firstName: formData.get("firstName"),
                email: formData.get("email"),
                phone: formData.get("phone"),
                address: formData.get("address"),
                nationality: formData.get("nationality"),
                specialRequest: formData.get("specialRequest")
            }
        };
        const paymentData = {
            order,
            booking,
            user,
            total,
            walletBalance,
            customer: order.customer
        };

        if (paymentMethod === "direct") {
            navigate("/payment-qr", {
                state: paymentData
            });
        } else {
            navigate("/payment-success", {
                state: {
                    ...paymentData,
                    paymentMethod: "wallet",
                    walletBalanceAfter: walletBalance - total
                }
            });
        }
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
                                    <FlightOrder booking={booking} formatPrice={formatPrice} />
                                );
                            case "tour":
                                return (
                                    <TourOrder booking={booking} formatPrice={formatPrice} />
                                );
                            case "hotel":
                                return (
                                    <HotelOrder booking={booking} formatPrice={formatPrice} />
                                );
                            case "attraction":
                                return (
                                    <AttractionOrder booking={booking} formatPrice={formatPrice} />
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
                                    <input type="text" name="lastName" defaultValue={lastName} required />
                                </div>
                                <div className="form_group">
                                    <label>Tên <span className="required">*</span></label>
                                    <input type="text" name="firstName" defaultValue={firstName} required />
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group">
                                    <label>Email <span className="required">*</span></label>
                                    <input type="email" name="email" defaultValue={user.email} required />
                                </div>

                                <div className="form_group">
                                    <label>Số điện thoại <span className="required">*</span></label>
                                    <input type="tel" name="phone" defaultValue={user.phone} required />
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group">
                                    <label>Địa chỉ <span className="required">*</span></label>
                                    <input type="text" name="address" defaultValue={user.address} required />
                                </div>
                                <div className="form_group">
                                    <label>Quốc tịch</label>
                                    <input type="text" name="nationality" defaultValue={user.nationality} />
                                </div>
                            </div>

                            <div className="form_group">
                                <label>Yêu cầu đặc biệt (không bắt buộc)</label>
                                <textarea name="specialRequest" rows={4} placeholder="Nhập yêu cầu của bạn tại đây..." />
                            </div>

                            <div className="payment_section">
                                <h3>Thông tin thanh toán</h3>

                                <div className="wallet_balance">
                                    <div className="wallet_icon">▣</div>
                                    <div>
                                        <span>Số dư ví hiện tại</span>
                                        <h2>{formatPrice(walletBalance)}</h2>
                                    </div>
                                </div>

                                <label className={`payment_option ${paymentMethod === "wallet" ? "selected" : ""}`}
                                    onClick={() => {
                                        setPaymentMethod("wallet");
                                        if (walletBalance < total) {
                                            setShowWalletWarning(true);
                                        }
                                    }}>
                                    <input type="radio" name="paymentMethod" value="wallet"
                                        checked={paymentMethod === "wallet"}
                                        onChange={() => setPaymentMethod("wallet")} />
                                    <span className="payment_option_icon">▣</span>
                                    <span>Ví của website</span>

                                    <span className={walletBalance >= total ? "wallet_enough" : "wallet_not_enough"}>
                                        {walletBalance >= total ? "Đủ tiền" : "Không đủ tiền"}</span>
                                </label>

                                <label className={`payment_option ${paymentMethod === "direct" ? "selected" : ""}`}>
                                    <input type="radio" name="paymentMethod" value="direct"
                                        checked={paymentMethod === "direct"}
                                        onChange={() => setPaymentMethod("direct")} />
                                    <span className="payment_option_icon">▤</span>
                                    <span>Thanh toán trực tiếp</span>
                                    <span className="qr_badge">Quét mã QR</span>
                                </label>

                                <label className={`payment_option ${paymentMethod === "visa" ? "selected" : ""}`}>
                                    <input type="radio" name="paymentMethod" value="visa"
                                        checked={paymentMethod === "visa"}
                                        onChange={() => setPaymentMethod("visa")} />
                                    <span className="payment_option_icon">▤</span>
                                    <span>Visa •••• •••• •••• 4242</span>
                                </label>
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

                        {showWalletWarning && (
                            <div className="wallet_modal_overlay">
                                <div className="wallet_modal">
                                    <button type="button" className="wallet_modal_close" onClick={() => {
                                        setShowWalletWarning(false);
                                        setPaymentMethod("");
                                    }}>x
                                    </button>

                                    <div className="wallet_warning_icon">!</div>
                                    <h2>Không đủ số dư trong ví</h2>
                                    <p>Số dư hiện tại của bạn là {formatPrice(walletBalance)}, không đủ để thanh
                                        toán {formatPrice(total)}.</p>
                                    <div className="wallet_modal_actions">
                                        <button type="button" onClick={() => {
                                            setShowWalletWarning(false);
                                            setPaymentMethod("");
                                        }}>Hủy
                                        </button>
                                        <button type="button" onClick={() => navigate("/addfund", {
                                            state: {
                                                booking,
                                                walletBalance,
                                                requiredAmount: total - walletBalance
                                            }
                                        })}>Nạp thêm
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}