import {useState, type FormEvent} from "react";
import type Order from "../type/Order";
import type {SupportType} from "../type/Support";
import "../css/components/CreateSupportPopup.css";

export interface SupportRequestDraft {
    orderId: string;
    supportType: SupportType;
    message: string;
}

interface CreateSupportPopupProps {
    orders: Order[];
    onClose: () => void;
    onSubmit: (request: SupportRequestDraft) => void;
}

export default function CreateSupportPopup({orders, onClose, onSubmit}: CreateSupportPopupProps) {
    const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.code ?? "");
    const [supportType, setSupportType] = useState<SupportType>("other");
    const [message, setMessage] = useState("");
    const [formError, setFormError] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const selectedOrder = orders.find(order => order.code === selectedOrderId);
        if (!selectedOrder) {
            setFormError("Vui lòng chọn một đơn hàng.");
            return;
        }

        const trimmedMessage = message.trim();
        if (!trimmedMessage) {
            setFormError("Vui lòng nhập nội dung yêu cầu.");
            return;
        }

        onSubmit({
            orderId: selectedOrder.code,
            supportType,
            message: trimmedMessage
        });
    };

    return (
        <div
            className="support-request-popup-backdrop"
            onMouseDown={event => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="support-request-popup"
                role="dialog"
                aria-modal="true"
                aria-labelledby="support-create-title"
            >
                <button
                    type="button"
                    className="support-request-popup-close"
                    onClick={onClose}
                    aria-label="Đóng"
                >
                    &times;
                </button>
                <h2 id="support-create-title">Tạo yêu cầu hỗ trợ</h2>
                <form className="support-request-popup-form" onSubmit={handleSubmit}>
                    {formError && <p className="support-request-popup-error" role="alert">{formError}</p>}
                    <label htmlFor="support-order">Đơn hàng</label>
                    <select
                        id="support-order"
                        value={selectedOrderId}
                        onChange={event => setSelectedOrderId(event.target.value)}
                        required
                        disabled={orders.length === 0}
                    >
                        <option value="" disabled>Chọn đơn hàng</option>
                        {orders.map(order => (
                            <option key={order.id} value={order.code}>
                                {order.code} - {order.name}
                            </option>
                        ))}
                    </select>
                    {orders.length === 0 && (
                        <p className="support-request-popup-empty">
                            Bạn chưa có đơn hàng để gửi yêu cầu hỗ trợ.
                        </p>
                    )}
                    <label htmlFor="support-type">Loại yêu cầu</label>
                    <select
                        id="support-type"
                        value={supportType}
                        onChange={event => {
                            switch (event.target.value) {
                                case "refund":
                                case "changeInfo":
                                case "changeDate":
                                case "other":
                                    setSupportType(event.target.value);
                                    break;
                            }
                        }}
                    >
                        <option value="refund">Yêu cầu hoàn tiền</option>
                        <option value="changeInfo">Đổi thông tin</option>
                        <option value="changeDate">Dời lịch</option>
                        <option value="other">Yêu cầu khác</option>
                    </select>
                    <label htmlFor="support-message">Nội dung yêu cầu</label>
                    <textarea
                        id="support-message"
                        value={message}
                        onChange={event => setMessage(event.target.value)}
                        placeholder="Mô tả yêu cầu hỗ trợ của bạn..."
                        rows={4}
                        required
                    />
                    <div className="support-request-popup-actions">
                        <button type="button" className="support-request-popup-cancel" onClick={onClose}>
                            Hủy
                        </button>
                        <button
                            type="submit"
                            className="support-request-popup-submit"
                            disabled={orders.length === 0}
                        >
                            Gửi yêu cầu
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}
