import {Link, useSearchParams, useNavigate} from "react-router-dom";
import {useSelector} from "react-redux";
import type {RootState} from "../../store/store.ts";
import {useState} from "react";
import Reiview from "../Reiview.tsx";

export function Order() {
    const [searchParams] = useSearchParams();
    const [reviewOrderCode, setReviewOrderCode] = useState<string | null>(null);
    const [cancelOrder, setCancelOrder] = useState<any>(null);
    const [cancelReason, setCancelReason] = useState("");
    const [cancelMessage, setCancelMessage] = useState(false);

    const navigate = useNavigate();
    const subType1 = searchParams.get("subType1") || "all";
    const subType2 = searchParams.get("subType2") || "all_order";
    const typeLabels = {
        flight: "Vé máy bay",
        hotel: "Khách sạn",
        tour: "Tour",
        attraction: "Khu vui chơi",
    };
    const statusLabels = {
        processing: "Đang đặt",
        cancelled: "Đã hủy",
        completed: "Đã hoàn thành",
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
                            <Link to="/user?type=order&subType1=attraction&subType2=all_order"
                                  className={subType1 === "attraction" ? "selected" : "item"}>Khu vui chơi</Link>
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
                            <Link to={`/user?type=order&subType1=${subType1}&subType2=completed`}
                                  className={subType2 === "completed" ? "selected" : "item"}>Đã hoàn thành</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="orders-list">
                {filteredOrders.length > 0 ? filteredOrders.map(item => (
                    <article className="order-card" data-nid={item.id} key={item.id}
                             onClick={() => navigate("/payment-success", {
                                 state: {
                                     order: {
                                         ...item,
                                         customer: {
                                             lastName: "Nguyễn",
                                             firstName: "Văn A",
                                             email: "example@gmail.com",
                                             phone: "0123456789",
                                             address: "TP. Hồ Chí Minh",
                                             nationality: "Việt Nam",
                                             specialRequest: ""
                                         }
                                     }
                                 }
                             })} style={{cursor: "pointer"}}>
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
                            {item.status === "processing" && (
                                <div className="order-card__actions">
                                    <button type="button" className="order-review-button" onClick={(e) => {
                                        e.stopPropagation();
                                        setCancelOrder(item);
                                        setCancelReason("");
                                    }}>Hủy đơn
                                    </button>
                                </div>
                            )}

                            {item.status === "completed" && (
                                <div className="order-card__actions">
                                    <button type="button" className="order-review-button" onClick={(e) => {
                                        e.stopPropagation();
                                        setReviewOrderCode(item.code);
                                    }}>Viết đánh giá
                                    </button>
                                </div>
                            )}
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
            {cancelOrder && (
                <div className="cancel-popup-overlay">
                    <div className="cancel-popup">
                        <h2>Yêu cầu hủy đơn</h2>

                        <div className="cancel-order-info">
                            <h3>{cancelOrder.name}</h3>
                            <p>Mã đơn: {cancelOrder.code}</p>
                            <p>Loại dịch vụ: {typeLabels[cancelOrder.type as keyof typeof typeLabels]}</p>
                            <p>Ngày đặt: {cancelOrder.date}</p>
                            <p>Tổng tiền:{" "}{cancelOrder.price.toLocaleString("vi-VN")} ₫</p>
                            <p>Trạng thái: Đang đặt</p>
                        </div>
                        <div className="cancel-reason">
                            <label htmlFor="cancelReason">
                                Lý do hủy đơn
                            </label>
                            <textarea id="cancelReason" value={cancelReason}
                                      onChange={(e) => setCancelReason(e.target.value)}
                                      placeholder="Vui lòng nhập lý do bạn muốn hủy đơn..." rows={4}/>
                        </div>

                        <div className="cancel-popup-actions">
                            <button type="button" onClick={() => {
                                setCancelOrder(null);
                                setCancelReason("");
                            }}>Quay lại
                            </button>
                            <button type="button" disabled={!cancelReason.trim()} onClick={() => {
                                setCancelOrder(null);
                                setCancelReason("");
                                setCancelMessage(true);
                            }}>Gửi yêu cầu
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {cancelMessage && (
                <div className="cancel-popup-overlay">
                    <div className="cancel-popup cancel-success">
                        <h2>Đã gửi yêu cầu!</h2>
                        <p>Yêu cầu hủy đơn của bạn đã được gửi thành công.</p>
                        <button type="button" onClick={() => setCancelMessage(false)}>Đóng</button>
                    </div>
                </div>
            )}
        </div>
    );
}