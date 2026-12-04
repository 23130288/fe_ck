import "../css/Walllet.css";
import PaymentMethod from "../components/user/PaymentMethod.tsx";

export default function Wallet() {

    return (<>
        <div className="wallet">
            <div className="wallet-header">
               
                <div className="wallet-info">
                    <h2>Số dư Ví</h2>
                    <strong>VND 0</strong>
                </div>
                <div className="wallet-info">
                    <h2>Số Voucher</h2>
                    <strong> 0</strong>
                </div>
            </div>

            <div className="wallet-footer">
                <PaymentMethod />
            </div>
        </div>

    </>);
}