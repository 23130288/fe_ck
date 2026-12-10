import {useState} from "react";
import {useNavigate} from "react-router"

import "../../css/ProductDetail/AttractionDetail.css";

import type {Attraction} from "../../type/Attraction.tsx";

import ListProductReviews from "../../components/ListProductReviews.tsx";
import ProductReview from "../../components/ProductReview.tsx";

interface AttractionDetailProps {
    product: Attraction;
}

export default function AttractionDetail({product}: AttractionDetailProps) {
    const navigate = useNavigate();
    const [showAllReviews, setShowAllReviews] = useState(false);
    const getDateKey = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const today = new Date();
    const dates = Array.from({length: 7}, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() + index);
        return date;
    });

    const [selectedDate, setSelectedDate] = useState(getDateKey(today));
    const [selectedTime, setSelectedTime] = useState("");
    const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
    const [adults, setAdults] = useState(1);
    const [teens, setTeens] = useState(0);
    const [kids, setKids] = useState(0);

    const timeSlots = product.time_slots ?? [];

    return (<div className="product-detail-main attraction-detail">
        <section className="section-header flex space-between">
            <div className="left-box flex">
                <h1>{product.name}</h1>
                <span>{product.place}</span>
            </div>
            <div className="right-box">
                <button className={`wishlist-button`}>
                    <i className="fa-solid fa-heart"></i>
                </button>
            </div>
        </section>
        <section className="section-images grid">
            <img src={product.image} alt=""/>
            <div className="sub-images grid">
                {product.images.slice(0, 4).map((img) => (<img src={img} alt=""/>))}
            </div>
        </section>
        <section className="section-main-split grid">
            <div className="left-main flex vertical">
                <div className="main-section-overview flex vertical">
                    <div className="cancelation-box flex horizontal">
                        <i className={`fa-solid ${product.services.free_cancellation ? "fa-check green" : "fa-xmark red"}`}></i>
                        <div className="flex vertical">
                            {product.services.free_cancellation ? (<>
                                <span className="green bold">Miễn phí hủy</span>
                                <span>{product.services.cancellation_deadline ? `${product.services.cancellation_deadline}`
                                    : "Có thể hủy miễn phí"}</span>
                            </>) : (<>
                                <span className="red bold">Không hỗ trợ hủy miễn phí</span>
                                <span>Vui lòng kiểm tra chính sách hủy trước khi đặt.</span>
                            </>)}
                        </div>
                    </div>
                    <div className="duration-box flex horizontal">
                        <i className="fa-regular fa-clock"></i>
                        <span
                            className="duration bold">Khung giờ: {product.opening_hours.open} - {product.opening_hours.close}</span>
                    </div>
                    <span className="description">{product.description}</span>
                    <h2>Lý do nên đi</h2>
                    <div className="list-why-visits flex vertical">
                        {product.reasons_to_visit.map((reason, index) => (
                            <span key={index}><i className="fa-solid fa-check green"></i>{reason}</span>
                        ))}
                    </div>
                    <div className="services-box grid">
                        <div className="included-box flex vertical">
                            <h2>Đã bao gồm</h2>
                            {product.included.map((item, index) => (
                                <span key={index}><i className="fa-solid fa-check green"></i>{item}</span>
                            ))}
                        </div>
                        <div className="excluded-box flex vertical">
                            <h2>Không bao gồm</h2>
                            {product.excluded.map((item, index) => (
                                <span key={index}><i className="fa-solid fa-xmark red"></i>{item}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="main-section-reviews flex vertical">
                    <h2>Đánh giá</h2>
                    <div className="review-points-box flex horizontal">
                        <span className="review-points">{product.reviewPoints}</span>
                        <span className="review-text">Tốt</span>
                        <span className="review-numbers">{product.reviewNumbers} đánh giá</span>
                    </div>
                    <h2>Bình luận của khách hàng</h2>
                    {product.reviews && (<>
                        <ListProductReviews reviews={product.reviews} start={0}
                                            end={showAllReviews ? product.reviews.length : 3}/>
                        {product.reviews.length > 3 && (
                            <button className="read-all-reviews" onClick={() => setShowAllReviews(!showAllReviews)}>
                                {showAllReviews ? "Thu gọn đánh giá" : "Tất cả đánh giá"}
                            </button>
                        )}
                    </>)}
                </div>
            </div>
            <div className="right-main flex vertical">
                <div className="review-box flex vertical">
                    <div className="review-points-box flex">
                        <div className="flex vertical">
                            <span className="review-text">Tốt</span>
                            <span className="review-numbers">{product.reviewNumbers} đánh giá</span>
                        </div>
                        <span className="review-points">{product.reviewPoints}</span>
                    </div>
                    <div className="review-comments-box flex vertical">
                        {product.reviews ? (
                            <ProductReview review={product.reviews[0]}/>
                        ) : (
                            <p>Chưa có đánh giá nào.</p>
                        )}
                    </div>
                </div>
                <div className="main-section-ticket-pricing flex vertical">
                    <h2>Vé và giá cả</h2>
                    <div className="ticket-date-section flex vertical">
                        <h3>Chọn ngày tham quan</h3>
                        <div className="dates-box flex horizontal">
                            {dates.slice(0, 3).map((date) => {
                                const dateKey = getDateKey(date);
                                return (
                                    <button type="button"
                                            className={`date-item flex vertical ${selectedDate === dateKey ? "active" : ""}`}
                                            onClick={() => setSelectedDate(dateKey)}>
                                        <span
                                            className="date-weekday">{date.toLocaleDateString("vi-VN", {weekday: "short"})}</span>
                                        <span className="date-day">{date.getDate()}</span>
                                        <span className="date-month">Tháng {date.getMonth() + 1}</span>
                                    </button>);
                            })}
                        </div>
                        <div className="date-picker-box flex horizontal">
                            <label className="ticket-date">Hoặc chọn ngày khác:</label>
                            <input id="ticket-date" type="date" min={getDateKey(today)} value={selectedDate}
                                   onChange={(e) => setSelectedDate(e.target.value)}/>
                        </div>
                    </div>
                    <div className="ticket-time-section flex vertical">
                        <h3>Chọn thời gian</h3>
                        <div className="times-box flex horizontal">
                            {timeSlots.length > 0 ? (timeSlots.map((time) => (
                                    <button type="button"
                                            className={`time-item flex ${selectedTime === time ? "active" : ""}`}
                                            onClick={() => setSelectedTime(time)}>
                                        <i className="fa-regular fa-clock"></i>{time}
                                    </button>))
                            ) : (
                                <p>Chưa có thông tin khung giờ.</p>
                            )}
                        </div>
                    </div>
                    <div className="ticket-type-section flex vertical">
                        <h3>Chọn loại vé</h3>
                        <div className="tickets-box flex vertical">
                            {product.ticket_types.map((ticket) => (
                                <div
                                    className={`ticket-item flex vertical space-between ${selectedTicket === ticket.id ? "active" : ""}`}>
                                    <div className="ticket-info flex vertical">
                                        <div className="upper-title flex horizontal space-between">
                                            <h3>{ticket.name}</h3>
                                            {selectedTicket === ticket.id && (
                                                <button className="cancel-ticket-select"
                                                        onClick={() => setSelectedTicket(null)}>Bỏ chọn</button>
                                            )}
                                        </div>
                                        <p>{ticket.description}</p>
                                        {ticket.age_range && (<span>Độ tuổi: {ticket.age_range}</span>)}
                                        {ticket.benefits.length > 0 && (
                                            <div className="ticket-benefits flex vertical">
                                                {ticket.benefits.map((benefit) => (
                                                    <span className="flex"><i
                                                        className="fa-solid fa-circle-info"></i>{benefit}</span>
                                                ))}
                                            </div>)}
                                        <span className="ticket-price">Giá: <span
                                            className="bold">{ticket.price.toLocaleString("vi-VN")} VNĐ</span></span>
                                    </div>
                                    <div className="ticket-action flex vertical">
                                        {selectedTicket === ticket.id ? (
                                            <div className="ticket-booking-section flex vertical">
                                                <div className="passenger-item flex space-between">
                                                    <div>
                                                        <label>Người lớn</label>
                                                        <p>Từ 18 tuổi trở lên</p>
                                                    </div>
                                                    <div className="counter flex">
                                                        <button type="button" disabled={adults <= 1}
                                                                onClick={() => setAdults(Math.max(1, adults - 1))}>−
                                                        </button>
                                                        <span>{adults}</span>
                                                        <button type="button" onClick={() => setAdults(adults + 1)}>+
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="passenger-item flex space-between">
                                                    <div>
                                                        <label>Thanh thiếu niên</label>
                                                        <p>Từ 13 - 17 tuổi</p>
                                                    </div>
                                                    <div className="counter flex">
                                                        <button type="button" disabled={teens <= 0}
                                                                onClick={() => setTeens(Math.max(0, teens - 1))}>−
                                                        </button>
                                                        <span>{teens}</span>
                                                        <button type="button" disabled={teens + kids >= adults * 2}
                                                                onClick={() => setTeens(teens + 1)}>+
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="passenger-item flex space-between">
                                                    <div>
                                                        <label>Trẻ em</label>
                                                        <p>Dưới 12 tuổi</p>
                                                    </div>
                                                    <div className="counter flex">
                                                        <button type="button" disabled={kids <= 0}
                                                                onClick={() => setKids(Math.max(0, kids - 1))}>−
                                                        </button>
                                                        <span>{kids}</span>
                                                        <button type="button" disabled={teens + kids >= adults * 2}
                                                                onClick={() => setKids(kids + 1)}>+
                                                        </button>
                                                    </div>
                                                </div>
                                                <button type="button" className="continue-payment-btn"
                                                        onClick={() => navigate("/ct_orderPage", {
                                                            state: {
                                                                type: "attraction", product, ticket,
                                                                selectedDate,selectedTime, passengers: {adults, teens, kids,}
                                                            }
                                                        })}>Tiếp tục
                                                </button>
                                            </div>
                                        ) : (
                                            <button type="button" className="select-ticket-btn"
                                                    onClick={() => setSelectedTicket(ticket.id)}>Chọn vé
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>);
}