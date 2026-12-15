import "../css/AddFund.css";
import "../css/ct_Order.css";

import {useState} from "react";
import type {FormEvent} from "react";
import {useLocation, useNavigate} from "react-router";
import type {BookingState} from "./Ct_Order";

type AddFundRouteState = {
    booking?: BookingState;
    walletBalance?: number;
    requiredAmount?: number;
};

export default function AddFund() {
    const location = useLocation();
    const navigate = useNavigate();
    const routeState = location.state as AddFundRouteState | null;
    const booking = routeState?.booking;
    const walletBalance = Number(routeState?.walletBalance) || 0;
    const requiredAmount = Number(routeState?.requiredAmount);
    const suggestedAmount = requiredAmount > 0 ? Math.ceil(requiredAmount) : 100000;
    const [amount, setAmount] = useState(String(suggestedAmount));
    const [paymentMethod, setPaymentMethod] = useState<"direct" | "visa">("direct");
    const [error, setError] = useState("");

    const amountOptions = [100000, 200000, 500000, 1000000, 2000000, 5000000];
    const formatPrice = (value: number) => value.toLocaleString("vi-VN") + " ₫";

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const topUpAmount = Number(amount);

        if (!Number.isSafeInteger(topUpAmount) || topUpAmount <= 0) {
            setError("Vui lòng nhập số tiền nạp là số nguyên dương.");
            return;
        }

        if (!booking) {
            setError("Không tìm thấy đơn hàng cần cập nhật số dư.");
            return;
        }

        if (paymentMethod === "direct") {
            navigate("/payment-qr", {
                state: {
                    booking,
                    total: topUpAmount,
                    walletBalance,
                    walletTopUp: true
                }
            });
            return;
        }

        navigate("/ct_orderPage", {
            replace: true,
            state: {
                booking,
                walletBalance: walletBalance + topUpAmount
            }
        });
    };

    return (
        <div className="container">
            <section className="right_block add_fund_page">
                <button type="button" className="add_fund_back" onClick={() => navigate(-1)}>
                    ← Quay lại
                </button>
                <h2>Nạp tiền vào ví</h2>
                <form className="add_fund_form" onSubmit={handleSubmit}>
                    <div className="payment_section">
                        <h3>Số dư ví hiện tại</h3>
                        <div className="wallet_balance">
                            <div className="wallet_icon">▣</div>
                            <div>
                                <span>Số dư hiện tại</span>
                                <h2>{formatPrice(walletBalance)}</h2>
                            </div>
                        </div>

                        <h3>Chọn số tiền muốn nạp</h3>
                        <div className="add_fund_amount_grid">
                            {amountOptions.map(option => (
                                <label
                                    className={`payment_option ${amount === String(option) ? "selected" : ""}`}
                                    key={option}
                                >
                                    <input
                                        type="radio"
                                        name="fundAmount"
                                        value={option}
                                        checked={amount === String(option)}
                                        onChange={() => {
                                            setAmount(String(option));
                                            setError("");
                                        }}
                                    />
                                    <span>{formatPrice(option)}</span>
                                </label>
                            ))}
                        </div>
                        {requiredAmount > 0 && (
                            <label
                                className={`payment_option add_fund_shortfall_option ${amount === String(suggestedAmount) ? "selected" : ""}`}
                            >
                                <input
                                    type="radio"
                                    name="fundAmount"
                                    value={suggestedAmount}
                                    checked={amount === String(suggestedAmount)}
                                    onChange={() => {
                                        setAmount(String(suggestedAmount));
                                        setError("");
                                    }}
                                />
                                <span>Đủ phần còn thiếu</span>
                                <span className="qr_badge">{formatPrice(suggestedAmount)}</span>
                            </label>
                        )}

                        <div className="form_group add_fund_custom_amount">
                            <label htmlFor="add-fund-amount">Hoặc nhập số tiền khác</label>
                            <input
                                id="add-fund-amount"
                                type="number"
                                min="1"
                                step="1"
                                inputMode="numeric"
                                value={amount}
                                onChange={event => {
                                    setAmount(event.target.value);
                                    setError("");
                                }}
                                required
                            />
                        </div>

                        <div className="add_fund_payment_options">
                            <h3>Phương thức thanh toán</h3>
                            <label className={`payment_option ${paymentMethod === "direct" ? "selected" : ""}`}>
                                <input
                                    type="radio"
                                    name="fundPaymentMethod"
                                    value="direct"
                                    checked={paymentMethod === "direct"}
                                    onChange={() => setPaymentMethod("direct")}
                                />
                                <span className="payment_option_icon">▤</span>
                                <span>Thanh toán trực tiếp</span>
                                <span className="qr_badge">Quét mã QR</span>
                            </label>
                            <label className={`payment_option ${paymentMethod === "visa" ? "selected" : ""}`}>
                                <input
                                    type="radio"
                                    name="fundPaymentMethod"
                                    value="visa"
                                    checked={paymentMethod === "visa"}
                                    onChange={() => setPaymentMethod("visa")}
                                />
                                <span className="payment_option_icon">▤</span>
                                <span>Visa •••• 4242</span>
                            </label>
                        </div>
                    </div>

                    {error && <p className="add_fund_error" role="alert">{error}</p>}
                    <div className="booking_submit">
                        <div className="booking_submit_info">
                            <span>Số tiền nạp</span>
                            <p>{formatPrice(Number(amount) || 0)}</p>
                        </div>
                        <button type="submit">Xác nhận nạp tiền</button>
                    </div>
                </form>
            </section>
        </div>
    );
}
