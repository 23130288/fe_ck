import "../css/Walllet.css";
import PaymentMethod from "../components/PaymentMethod.tsx";
import Voucher from "../components/Voucher.tsx";

export default function Wallet() {

    return (<>
        <div className="wallet container">
            <div className="wallet-header">
                <div className="wallet-info">
                    <h2>Số dư Ví</h2>
                    <strong>VND 1 000 000 000</strong>
                </div>
                <div className="wallet-info">
                    <h2>Số Voucher</h2>
                    <strong>6</strong>
                </div>
            </div>
            <Voucher />
            <PaymentMethod />
        </div>

    </>);
}