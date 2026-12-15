import "../css/PaymentQR.css";

import {useEffect, useState} from "react";
import {useLocation, useNavigate} from "react-router";

import {formatPrice} from "./Ct_Order";

export default function PaymentQR() {
    const location = useLocation();
    const navigate = useNavigate();

    const paymentData = location.state;

    const [timeLeft, setTimeLeft] = useState(300);

    useEffect(() => {
        if (!paymentData?.booking) {
            navigate("/ct_orderPage", {replace: true});
            return;
        }

        const countdown = setInterval(() => {
            setTimeLeft(prev => Math.max(0, prev - 1));
        }, 1000);

        const demoPayment = setTimeout(() => {
            navigate("/payment-success", {
                state: {
                    ...paymentData,
                    paymentMethod: "direct",
                    paymentStatus: "success"
                }
            });
        }, 3000);

        return () => {
            clearInterval(countdown);
            clearTimeout(demoPayment);
        };
    }, []);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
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

                <div className="step active">
                    <span className="step_num">3</span>
                    <span>Hoàn tất đặt vé</span>
                </div>
            </div>
            <div className="qr_payment_container">
                <button className="qr_back" onClick={() => navigate(-1)}> Quay lại</button>

                <div className="qr_header">
                    <h1>Quét mã để thanh toán</h1>
                    <p>Vui lòng quét mã QR để thanh toán trong vòng 5 phút</p>
                </div>

                <div className="qr_image">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgap3vZ1wInJ0hFnd3x7T90UYj9sHJCQxcJmEwCAoMaw&s=10"
                        alt="Mã QR thanh toán demo"/>
                </div>

                <div className="qr_timer">
                    <h2>
                        {String(minutes).padStart(2, "0")}:
                        {String(seconds).padStart(2, "0")}
                    </h2>
                    <span>Thời gian còn lại</span>
                </div>

                <div className="qr_amount">
                    <span>Tổng thanh toán</span>
                    <h2>{formatPrice(paymentData.total)}</h2>
                </div>
            </div>
        </div>
    );
}