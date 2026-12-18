import {Link, useSearchParams} from "react-router-dom";
import {useState} from "react";
import {useSelector} from "react-redux";
import type {RootState} from "../../store/store.ts";
import type SupportItem from "../../type/Support";
import type {SupportStatus, SupportType} from "../../type/Support";
import CreateSupportPopup, {type SupportRequestDraft} from "../CreateSupportPopup.tsx";

export default function Support() {
    const [searchParams] = useSearchParams();
    const orders = useSelector((state: RootState) => state.orders.orders);
    const type = searchParams.get("subtype") || "all_support";
    const [isPopupOpen, setPopupOpen] = useState(false);

    const [supports, setSupports] = useState<SupportItem[]>([
        {
            id: 1,
            orderId: "Đơn hàng #1003",
            date: "02/11/2026",
            supportType: "refund",
            message: "Hoàn tiền vé máy bay do chuyến bay bị hủy.",
            description: "Yêu cầu hoàn tiền đã được tiếp nhận.",
            status: "processing",
        },
        {
            id: 2,
            orderId: "Đơn hàng #1004",
            date: "03/11/2026",
            supportType: "changeInfo",
            message: "Cập nhật họ tên hành khách trên vé.",
            description: "Yêu cầu cập nhật thông tin đã được xử lý.",
            status: "done",
        },
        {
            id: 3,
            orderId: "Đơn hàng #1005",
            date: "04/11/2026",
            supportType: "refund",
            message: "Hoàn tiền khách sạn do thay đổi kế hoạch.",
            description: "Yêu cầu hoàn tiền đang chờ được xác nhận.",
            status: "processing",
        }
    ]);

    const typeLabels: Record<SupportType, string> = {
        refund: "Yêu cầu hoàn tiền",
        changeInfo: "Đổi thông tin",
        changeDate: "Dời lịch",
        other: "Yêu cầu khác"
    };

    const statusLabels: Record<SupportStatus, string> = {
        processing: "Đang xử lý",
        done: "Đã xử lý"
    };

    const handleCreateSupport = (request: SupportRequestDraft) => {
        setSupports(currentSupports => [{
            id: Date.now(),
            date: new Date().toLocaleDateString("vi-VN"),
            orderId: request.orderId,
            supportType: request.supportType,
            message: request.message,
            description: "Yêu cầu hỗ trợ đang chờ xử lý.",
            status: "processing"
        }, ...currentSupports]);
        setPopupOpen(false);
    };

    const filteredSupports = supports.filter(item => {
        if (type === "processing_support") {
            return item.status === "processing";
        }

        if (type === "done_support") {
            return item.status === "done";
        }

        return true;
    });

    return (
        <div className="support-page">
            <div className="sub_header">
                
                    <div className="support-page_heading">
                        <h2>Hỗ trợ</h2>
                        <button type="button" className="support-create-button" onClick={() => setPopupOpen(true)}>
                            Tạo yêu cầu hỗ trợ
                        </button>
                    </div>
                    <div className="sub_menu">
                        <div className="sub_menu_item">
                            <Link to="/user?type=support&subtype=all_support"
                                  className={type === "all_support" ? "selected" : "item"}>Tất cả</Link>
                            <Link to="/user?type=support&subtype=processing_support"
                                  className={type === "processing_support" ? "selected" : "item"}>Đang chờ xử lý</Link>
                            <Link to="/user?type=support&subtype=done_support"
                                  className={type === "done_support" ? "selected" : "item"}>Đã xử lý</Link>
                        </div>
                    </div>
                
            </div>

            <div className="support-list">
                {filteredSupports.length > 0 ? filteredSupports.map(item => (
                    <article className="support-card" data-nid={item.id} key={item.id}>
                        <div className="support-card__header">
                            <h3>{typeLabels[item.supportType]}</h3>
                            <span className={`support-card__status support-card__status--${item.status}`}>
                                {statusLabels[item.status]}
                            </span>
                        </div>
                        <div className="support-card__details">
                            <span className="support-card__order">{item.orderId}</span>
                            <span>{item.description}</span>
                            <span>Ngày gửi: {item.date}</span>
                        </div>
                    </article>
                )) : (
                    <p className="support-empty">Chưa có yêu cầu hỗ trợ nào.</p>
                )}
            </div>

            {isPopupOpen && (
                <CreateSupportPopup
                    orders={orders}
                    onClose={() => setPopupOpen(false)}
                    onSubmit={handleCreateSupport}
                />
            )}
        </div>
    );
}