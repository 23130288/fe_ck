import {Link, useSearchParams} from "react-router-dom";
import {useSelector} from "react-redux";
import type {RootState} from "../../store/store.ts";
import {useState} from "react";
import Reiview from "../Reiview.tsx";

export function Order() {
    const [searchParams] = useSearchParams();
    const [reviewOrderCode, setReviewOrderCode] = useState<string | null>(null);

    const subType1 = searchParams.get("subType1") || "all";
    const subType2 = searchParams.get("subType2") || "all_order";
    const typeLabels = {
        flight: "Vé máy bay",
        hotel: "Khách sạn",
        tour: "Tour",
    };
    const statusLabels = {
        processing: "Đang đặt",
        cancelled: "Đã hủy",
    };

    const orders = useSelector(
        (state: RootState) => state.orders.orders
    );
    const filteredOrders = orders.filter(item => {
        const matchType =
            subType1 === "all" || item.type === subType1;
        const matchStatus =
            subType2 === "all_order" || item.status === subType2;
        return matchType && matchStatus;
    });
    return (
        <div className="orders-page">
            <div className="sub_header">
                <div>
                    <h2>Order của tôi</h2>
                    <div className="sub_menu">
                        <div className="sub_menu_item">
                            <Link to="/user?type=order&subType1=all&subType2=all_order"
                                  className={subType1 === "all" ? "selected" : "item"}>Tất cả dịch vụ</Link>
                            <Link to="/user?type=order&subType1=flight&subType2=all_order"
                                  className={subType1 === "flight" ? "selected" : "item"}>Vé máy bay</Link>
                            <Link to="/user?type=order&subType1=hotel&subType2=all_order"
                                  className={subType1 === "hotel" ? "selected" : "item"}>Khách sạn</Link>
                            <Link to="/user?type=order&subType1=tour&subType2=all_order"
                                  className={subType1 === "tour" ? "selected" : "item"}>Tour</Link>
                        </div>
                    </div>

                    <div className="sub_menu">
                        <div className="sub_menu_item">
                            <Link to={`/user?type=order&subType1=${subType1}&subType2=all_order`}
                                  className={subType2 === "all_order" ? "selected" : "item"}>Tất cả</Link>
                            <Link to={`/user?type=order&subType1=${subType1}&subType2=processing`}
                                  className={subType2 === "processing" ? "selected" : "item"}>Đang đặt</Link>
                            <Link to={`/user?type=order&subType1=${subType1}&subType2=cancelled`}
                                  className={subType2 === "cancelled" ? "selected" : "item"}>Đã hủy</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="orders-list">
                {filteredOrders.length > 0 ? filteredOrders.map(item => (
                    <article className="order-card" data-nid={item.id} key={item.id}>
                        <div className="order-card__header">
                            <h3>{item.name}</h3>
                            <span className={`order-card__status order-card__status--${item.status}`}>
                                {statusLabels[item.status]}
                            </span>
                        </div>
                        <div className="order-card__details">
                            <span className="order-card__type">{typeLabels[item.type]}</span>
                            <span>{item.description}</span>
                            <span>Ngày đặt: {item.date}</span>
                            <strong>{item.price.toLocaleString("vi-VN")} ₫</strong>
                        </div>
                        <div className="order-card__actions">
                            <button
                                type="button"
                                className="order-review-button"
                                onClick={() => setReviewOrderCode(item.code)}
                            >
                                Viết đánh giá
                            </button>
                        </div>
                    </article>
                )) : (
                    <p className="orders-empty">Không tìm thấy đơn hàng phù hợp.</p>
                )}
            </div>
            {reviewOrderCode && (
                <Reiview
                    orderCode={reviewOrderCode}
                    onClose={() => setReviewOrderCode(null)}
                />
            )}
        </div>
    );
}