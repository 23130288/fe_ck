import {useState} from "react";
import "../css/Walllet.css";
import "../css/AddFund.css";
import PaymentMethod from "../components/PaymentMethod.tsx";
import Voucher from "../components/Voucher.tsx";

export default function Wallet() {
    const [showPopup, setShowPopup] = useState(false);
    const [amount, setAmount] = useState(100000);
    const [displayAmount, setDisplayAmount] = useState(100000);
    const [paymentMethod, setPaymentMethod] = useState<"direct" | "visa">("direct");
    return (<>
        <div className="wallet container">
            <div className="wallet-header flex horizontal">
                <div className="wallet-info flex vertical">
                    <h2>Số dư Ví</h2>
                    <strong>{displayAmount.toLocaleString("vi-VN")} VNĐ</strong>
                    <button className="add-money-button" onClick={() => setShowPopup(true)}>Nạp tiền</button>
                </div>
                <div className="wallet-info flex vertical">
                    <h2>Số Voucher</h2>
                    <strong>6</strong>
                </div>
            </div>
            <Voucher/>
            <PaymentMethod/>
            {showPopup && (
                <div className="popup-overlay flex" onClick={() => setShowPopup(false)}>
                    <div className="popup" onClick={(e) => e.stopPropagation()}>
                        <button className="deposit-close" onClick={() => setShowPopup(false)}>X</button>
                        <h2>Nạp tiền vào ví</h2>
                        <span>Chọn số tiền bạn muốn nạp vào tài khoản.</span>
                        <div className="deposit-amounts grid">
                            {[100000, 200000, 500000, 1000000].map((value) => (
                                <button className={amount === value ? "active" : ""} onClick={() => setAmount(value)}>
                                    {value.toLocaleString("vi-VN")} VNĐ
                                </button>
                            ))}
                        </div>
                        <label>Số tiền nạp</label>
                        <input type="number" value={amount} min={10000}
                               onChange={(e) => setAmount(Number(e.target.value))}/>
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
                        <button className="confirm-deposit" disabled={amount <= 0}
                                onClick={() => {
                                    setDisplayAmount(amount + displayAmount);
                                    setShowPopup(false);
                                }}>Xác nhận nạp tiền
                        </button>
                    </div>
                </div>
            )}
        </div>
    </>);
}