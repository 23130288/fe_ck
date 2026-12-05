import "../css/Walllet.css";
import PaymentMethod from "../components/user/PaymentMethod.tsx";
import Voucher from "../components/Voucher.tsx";

export default function Wallet() {
    const vouchers = [
        {
            id: 1,
            code: "FLIGHT20",
            description: "Giảm 20% khi đặt vé máy bay nội địa, tối đa 500.000đ.",
            expiry: "15/12/2026",
            status: "available" as const,
        },
        {
            id: 2,
            code: "HOTEL150",
            description: "Giảm 150.000đ cho đơn đặt phòng từ 1.000.000đ.",
            expiry: "20/12/2026",
            status: "available" as const,
        },
        {
            id: 3,
            code: "FOOD50",
            description: "Giảm 50.000đ khi đặt dịch vụ ăn uống trong chuyến đi.",
            expiry: "10/01/2027",
            status: "available" as const,
        },
        {
            id: 4,
            code: "WELCOME20",
            description: "Giảm 20% cho đơn đặt dịch vụ du lịch đầu tiên.",
            expiry: "31/01/2027",
            status: "available" as const,
        },
    ];

    return (<>
        <div className="wallet">
            <div className="wallet-header">
                <div className="wallet-info">
                    <h2>Số dư Ví</h2>
                    <strong>VND 1 000 000 000</strong>
                </div>
                <div className="wallet-info">
                    <h2>Số Voucher</h2>
                    <strong>{vouchers.length}</strong>
                </div>
            </div>
            <div className="wallet-vouchers">
                <h2>Voucher của tôi</h2>
                <div className="vouchers-list">
                    {vouchers.map(voucher => (
                        <Voucher key={voucher.id} voucher={voucher} />
                    ))}
                </div>
            </div>
            <PaymentMethod />
        </div>

    </>);
}