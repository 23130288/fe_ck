import {useState} from "react";
import {useNavigate} from "react-router";

import PassangerNumber from "../../components/PassangerNumber.tsx";
import DatePicker from "../../components/DatePicker.tsx";
import ProductReview from "../../components/ProductReview.tsx";
import ListProductReviews from "../../components/ListProductReviews.tsx";
import {useWishlist} from "../../api/Wishlist.ts";
import LoginPopup from "../../components/LoginPopup.tsx";

import type {Tour} from "../../type/Tour.tsx";
import ExploreMap from "../../components/ExploreMap.tsx";

interface TourDetailProps {
    product: Tour;
}

export default function TourDetail({product}: TourDetailProps) {
    const navigate = useNavigate();

    const [departureDate, setDepartureDate] = useState("");
    const [returnDate, setReturnDate] = useState("");

    const [openDay, setOpenDay] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [passengers, setPassengers] = useState({adults: 1, teens: 0, kids: 0});
    const [showAllReviews, setShowAllReviews] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const {entries, toggleWishlist, loading, error, isPending, isAuthenticated} = useWishlist();
    const isInWishlist = entries.some(item => item.type === "tour" && item.id === product.id);

    const handleWishlistToggle = () => {
        if (!isAuthenticated) {
            setShowLoginModal(true);
            return;
        }
        void toggleWishlist({
            id: product.id,
            type: "tour",
            name: product.name,
            image: product.image,
            place: product.place,
            price: product.price
        });
    };

    const formatPrice = (price: number) => {
        return price.toLocaleString("vi-VN") + "đ";
    };
    return (<div className="product-detail-main">
        <section className="section-header flex space-between">
            <div className="left-box flex">
                <h1>{product.name}</h1>
                <span>{product.place}</span>
            </div>
            <div className="right-box">
                <button
                    className={`wishlist-button${isInWishlist ? " is-active" : ""}`}
                    type="button"
                    aria-label={isInWishlist ? "Xóa khỏi danh sách yêu thích" : "Thêm vào danh sách yêu thích"}
                    aria-pressed={isInWishlist}
                    disabled={loading || isPending("tour", product.id)}
                    onClick={handleWishlistToggle}
                >
                    <i className="fa-solid fa-heart"></i>
                </button>
                {error && <p role="alert">{error}</p>}
            </div>
        </section>
        <section className="section-overview flex">
            <div className="image-box">
                <img src={product.image} alt=""/>
                {product.images.map((img) => (<img src={img} alt=""/>))}
            </div>
            <div className="review-box">
                <div className="review-points-box flex">
                    <div className="flex vertical">
                        <span className="review-text">Tốt</span>
                        <span className="review-numbers">{product.reviewNumbers} đánh giá</span>
                    </div>
                    <span className="review-points">{product.reviewPoints}</span>
                </div>
                <div className="review-comments-box">
                    {product.reviews ? (
                        <ProductReview review={product.reviews[0]}/>
                    ) : (
                        <p>Chưa có đánh giá nào.</p>
                    )}
                </div>
            </div>
        </section>
        <section className="section-information flex vertical">
            <div className="cancelation-box flex horizontal">
                <i className={`fa-solid ${product.cancellation_available ? "fa-check green" : "fa-xmark red"}`}></i>
                <div className="flex vertical">
                    {product.cancellation_available ? (<>
                        <span className="green bold">Miễn phí hủy</span>
                        <span>Có thể hủy miễn phí trước 24h</span>
                    </>) : (<>
                        <span className="red bold">Không hỗ trợ hủy miễn phí</span>
                        <span>Vui lòng kiểm tra chính sách hủy trước khi đặt.</span>
                    </>)}
                </div>
            </div>
            <div className="duration-box flex horizontal">
                <i className="fa-regular fa-clock"></i>
                <span className="duration bold">Khoảng thời gian: {product.duration}</span>
            </div>
            <h1>Tổng quan hành trình</h1>
            <div className="description-box flex vertical">
                <span className="description">{product.description}</span>
            </div>
            <div className="list-why-visits flex vertical">
                <h2>Lý do nên đi</h2>
                {product.reasons_to_visit.map((reason, index) => (
                    <span key={index}><i className="fa-solid fa-check green"></i>{reason}</span>
                ))}
            </div>
            <div className="included-box flex vertical">
                <h2>Bao gồm</h2>
                <div className="features-box">
                    {product.included.map((feature, index) => (
                        <div className="feature" key={index}>
                            <i className="fa-solid fa-check"></i>
                            <span>{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="excluded-box flex vertical">
                <h2>Không bao gồm</h2>
                <div className="features-box">
                    {product.excluded.map((item, index) => (
                        <div className="feature" key={index}>
                            <i className="fa-solid fa-xmark"></i>
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="list-why-visits flex vertical">
                <h2>Thông tin thêm</h2>
                {product.additional_informations.map((reason, index) => (
                    <span key={index}>{reason}</span>
                ))}
            </div>
        </section>
        <section className="section-schedule flex vertical">
            <h1>Lịch trình chi tiết</h1>
            <div className="schedule-list flex vertical">
                {product.schedule?.length ? (
                    product.schedule.map((item) => (
                        <div className="schedule-day" key={item.day}>
                            <div className="schedule-header"
                                 onClick={() => setOpenDay(openDay === item.day ? null : item.day)}>
                                <span>Ngày {item.day}: {item.title}</span>
                                <i className={`fa-solid ${openDay === item.day ? "fa-solid fa-angle-up" : "fa-solid fa-angle-down"}`}></i>
                            </div>
                            {openDay === item.day && (
                                <div className="schedule-content flex vertical">
                                    {item.activities.map((activity, index) => (
                                        <div className="schedule-activity" key={index}>
                                            <p>{activity}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    product.segments?.map((segment, index) => (
                        <div className="segment-item flex horizontal" key={index}>
                            <i className="fa-regular fa-circle"></i>
                            <div className="item-content flex vertical">
                                <span>Đi qua: <span className="bold">{segment.title}</span></span>
                                <span>{segment.description}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </section>
        <section className="section-mini-map flex vertical">
            <h1>Vị trí tour</h1>
            <ExploreMap locations={product.locations} mini/>
        </section>
        <section className="section-date-pick flex vertical">
            <h1>Lịch khởi hành</h1>
            <div className="search-filters-box flex horizontal space-between">
                <DatePicker type="range" label="Thời gian" placeholder="Chọn ngày đi - về"
                            onChange={(date, dates) => {
                                setDepartureDate(dates[0]?.toLocaleDateString("vi-VN") ?? "");
                                setReturnDate(dates[1]?.toLocaleDateString("vi-VN") ?? "");
                                console.log(date);
                                console.log(departureDate);
                                console.log(returnDate);
                            }}/>
                <PassangerNumber/>
                <button className="search-button">Tìm kiếm</button>
            </div>
            <div className="header-tour-date">
                <span>Ngày khởi hành</span>
                <span>Thông tin</span>
                <span>Tình trạng</span>
                <span>Giá tour</span>
            </div>
            <div className="list-tour-date flex vertical">
                {product.departure_date.map((date, index) => (
                    <div className={`tour-date ${selectedDate === date ? "selected" : ""}`} key={index}
                         onClick={() => setSelectedDate(date)}>
                        <span className="tour-date-item departure-date">{date}</span>
                        <span className="tour-date-item tour-information">{product.name}</span>
                        <span className="tour-date-item tour-status">{product.status || "Đang mở bán"}</span>
                        <span className="tour-date-item tour-price">{formatPrice(product.price)}</span>
                    </div>
                ))}
            </div>
            {selectedDate && (
                <div className="booking-action flex horizontal">
                    <PassangerNumber onChange={setPassengers}/>
                    <button className="booking-button" onClick={() => navigate("/ct_orderPage", {
                        state: {type: "tour", product, departureDate: selectedDate, passengers}
                    })}>
                        Đặt tour
                    </button>
                </div>
            )}
        </section>
        <section className="section-review flex vertical">
            <h1>Đánh giá</h1>
            {product.reviews && (<>
                <ListProductReviews reviews={product.reviews} start={0}
                                    end={showAllReviews ? product.reviews.length : 3}/>
                {product.reviews.length > 3 && (
                    <button className="read-all-reviews" onClick={() => setShowAllReviews(!showAllReviews)}>
                        {showAllReviews ? "Thu gọn đánh giá" : "Tất cả đánh giá"}
                    </button>
                )}
            </>)}
        </section>
        {showLoginModal && <LoginPopup onClose={() => setShowLoginModal(false)}/>}
    </div>);
}