import {useState} from "react";
import {useNavigate} from "react-router";

import "../../css/ProductDetail/HotelDetail.css";

import ListProductReviews from "../../components/ListProductReviews.tsx";
import type {Hotel} from "../../type/Hotel.tsx";
import {useWishlist} from "../../api/Wishlist.ts";
import LoginPopup from "../../components/LoginPopup.tsx";
import PassangerNumber from "../../components/PassangerNumber.tsx";
import DatePicker from "../../components/DatePicker.tsx";
import ExploreMap from "../../components/ExploreMap.tsx";
import HotelFacility from "../../components/HotelFacility.tsx";
import HotelHouseRule from "../../components/HotelHouseRule.tsx";

interface HotelDetailProps {
    product: Hotel;
}

export default function HotelDetail({product}: HotelDetailProps) {
    const navigate = useNavigate();

    const [showAllReviews, setShowAllReviews] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [bookingDates, setBookingDates] = useState({checkIn: "", checkOut: ""});
    const [passengers, setPassengers] = useState({adults: 1, teens: 0, kids: 0});

    const {entries, toggleWishlist, loading, error, isPending, isAuthenticated} = useWishlist();
    const isInWishlist = entries.some(item => item.type === "hotel" && item.id === product.id);
    const [selectedRooms, setSelectedRooms] = useState<Record<number, number>>({});

    const handleWishlistToggle = () => {
        if (!isAuthenticated) {
            setShowLoginModal(true);
            return;
        }
        void toggleWishlist({
            id: product.id,
            type: "hotel",
            name: product.name,
            image: product.image,
            place: `${product.place}, ${product.city}, ${product.country}`,
            price: product.price
        });
    };

    let totalPrice = 0;
    let totalCapacity = 0;
    for (const room of product.room_types) {
        const quantity = selectedRooms[room.id] || 0;
        const roomTotal = room.price * quantity;
        totalPrice += roomTotal;
        const roomCapacity = room.capacity * quantity;
        totalCapacity += roomCapacity;
    }
    let totalRooms = 0;
    for (const quantity of Object.values(selectedRooms)) {
        totalRooms += quantity;
    }

    const starRate = [];
    for (let i = 0; i < product.star_rating; i++) {
        starRate.push(<i key={i} className="fa-solid fa-star"></i>);
    }

    const handleBooking = () => {
        const roomList = [];
        for (const room of product.room_types) {
            const quantity = selectedRooms[room.id] || 0;
            if (quantity > 0) {
                const total = room.price * quantity;
                roomList.push({
                    id: room.id,
                    name: room.name,
                    image: room.image,
                    price: room.price,
                    quantity: quantity,
                    total: total
                });
            }
        }
        let totalRooms = 0;
        for (const room of roomList) {
            totalRooms = totalRooms + room.quantity;
        }
        let totalPrice = 0;
        for (const room of roomList) {
            totalPrice = totalPrice + room.total;
        }
        navigate("/ct_orderPage", {
            state: {
                type: "hotel",
                product: product,
                roomList: roomList,
                totalRooms: totalRooms,
                totalPrice: totalPrice,
                bookingDates: bookingDates,
                passengers: passengers
            }
        });
    };
    const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };
    const getAmenityIcon = (amenity: string) => {
        const icons: Record<string, string> = {
            "Hồ bơi": "fa-person-swimming",
            "Hồ bơi vô cực": "fa-water",
            "Spa": "fa-spa",
            "Nhà hàng": "fa-utensils",
            "Wi-Fi miễn phí": "fa-wifi",
            "Bãi đỗ xe": "fa-square-parking",
            "Dịch vụ phòng": "fa-bell-concierge",
            "Phòng gym": "fa-dumbbell",
            "Bãi biển riêng": "fa-umbrella-beach",
            "Dịch vụ đưa đón": "fa-car",
            "Lễ tân 24 giờ": "fa-clock",
            "Sân tennis": "fa-table-tennis-paddle-ball",
            "Trung tâm mua sắm": "fa-bag-shopping",
            "Câu lạc bộ trẻ em": "fa-children",
            "Bar": "fa-martini-glass"
        };
        return icons[amenity] || "fa-check";
    };

    return (<div className="product-detail-main hotel-main">
        <section className="section-header flex space-between">
            <div className="left-box flex">
                <h1>{product.name}</h1>
                <span>{product.place}, {product.city}, {product.country}</span>
                <div className="star-rating">{starRate}</div>
            </div>

            <div className="right-box">
                <button
                    className={`wishlist-button${isInWishlist ? " is-active" : ""}`}
                    type="button"
                    aria-label={isInWishlist ? "Xóa khỏi danh sách yêu thích" : "Thêm vào danh sách yêu thích"}
                    aria-pressed={isInWishlist}
                    disabled={loading || isPending("hotel", product.id)}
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
                <div className="map-box">
                    <ExploreMap locations={product.locations} mini2/>
                </div>
            </div>
        </section>
        <section className="section-information flex vertical">
            <h1>Tổng quan khách sạn</h1>
            <div className="features-box">
                {product.amenities.map((amenity, index) => (
                    <div className="feature flex" key={index}>
                        <i className={`fa-solid ${getAmenityIcon(amenity)}`}></i>
                        <span>{amenity}</span>
                    </div>
                ))}
            </div>
            <div className="description-box flex vertical">
                <span className="description">{product.description}</span>
            </div>
            <h1>Về khách sạn</h1>
            <div className="flex vertical">
                {product.about_property.map((property) => (
                    <span><span className="bold">{property.title}: </span>{property.description}</span>
                ))}
            </div>
        </section>
        <section className="section-room-types flex vertical">
            <h1>Danh sách phòng</h1>
            <div className="section-header">
                <div><span>Loại phòng</span></div>
                <div><span>Giá cả</span></div>
                <div><span>Chọn số lượng</span></div>
                <div></div>
            </div>
            <div className="split-box">
                <div className="room-list flex vertical">
                    {product.room_types.map((room) => (
                        <div className="room-item" key={room.id}>
                            <div className="room-info flex horizontal">
                                <img src={room.image} alt={room.name}/>
                                <div className="more-info flex vertical">
                                    <h2>{room.name}</h2>
                                    <p>{room.description}</p>
                                    <p>Sức chứa: {room.capacity} khách</p>
                                    <div className="amenities-box flex horizontal">
                                        {product.amenities.map((amenity, index) => (
                                            <div className="amenity" key={index}>
                                                <i className={`fa-solid ${getAmenityIcon(amenity)}`}></i>
                                                <span> {amenity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="room-price">
                                <span>{room.price.toLocaleString("vi-VN")} VNĐ</span>
                            </div>
                            <div className="room-amount">
                                <select name="roomAmount" value={selectedRooms[room.id] || 0} onChange={(e) => {
                                    const quantity = Number(e.target.value);
                                    const nextRooms = {...selectedRooms, [room.id]: quantity};
                                    let nextCapacity = 0;
                                    for (const item of product.room_types) {
                                        nextCapacity += item.capacity * (nextRooms[item.id] || 0);
                                    }
                                    const currentGuests = passengers.adults + passengers.teens + passengers.kids;
                                    if (currentGuests > nextCapacity) {
                                        alert("Không đủ phòng với số lượng hiện tại");
                                        return;
                                    }
                                    setSelectedRooms(nextRooms);
                                }}>
                                    <option value="0">0</option>
                                    {Array.from({length: room.quantity}, (_, index) => index + 1).map(index => (
                                        <option key={index} value={index}>
                                            {index} - {(room.price * index).toLocaleString("vi-VN")} VNĐ
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="pricing-box flex vertical">
                    <div className="total-price-box">
                        <span className="bold">{totalRooms} </span><span>phòng - </span>
                        <span className="bold">{totalPrice.toLocaleString("vi-VN")} VNĐ</span>
                    </div>
                    <div className="passenger-box">
                        <PassangerNumber maxPassengers={totalCapacity} onChange={(value) => {
                            setPassengers(value)
                        }}/>
                    </div>
                    <div className="date-box">
                        <DatePicker type="range" label="Chọn ngày đi - về" placeholder="checkin - checkout"
                                    onChange={(_date, dates) => {
                                        setBookingDates({
                                            checkIn: dates[0] ? formatDate(dates[0]) : "",
                                            checkOut: dates[1] ? formatDate(dates[1]) : ""
                                        });
                                    }}/>
                    </div>
                    <button className="reserve-button" onClick={handleBooking}
                            disabled={totalRooms === 0 || !bookingDates.checkIn || !bookingDates.checkOut
                                || passengers.adults + passengers.teens + passengers.kids > totalCapacity}>Đặt phòng
                    </button>
                    <span>Bạn chưa phải trả tiền</span>
                </div>
            </div>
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
        <section className="section-area flex vertical">
            <h1>Khu vực gần đây</h1>
            <div className="list-areas flex vertical">
                {product.area_info?.restaurants_cafes?.map((item) => (
                    <div className="area-item flex horizontal space-between">
                        <span>{item.name}</span>
                        <span className="distance">{item.distance}</span>
                    </div>
                ))}
            </div>
            <h1>Các nhà hàng</h1>
            <div className="restaurant-box flex vertical">
                <h2>Nhà hàng #{product.area_info.restaurants.on_site}</h2>
                {product.area_info.restaurants.details.map((resItem) => (<>
                    <span className="bold">Ẩm thực</span>
                    <span>{resItem.cuisine.join(" . ")}</span>
                    <span className="bold">Không khí</span>
                    <span>{resItem.ambience.join(" . ")}</span>
                    <span className="bold">Thời gian mở</span>
                    <span>{resItem.open_for.join(" . ")}</span>
                </>))}
            </div>
        </section>
        <section className="section-faciltities flex vertical">
            <h1>Các tiện nghi</h1>
            <div className="list-facilities grid">
                <HotelFacility title="Tiện nghi nổi bật" items={product.facilities.great_for_your_stay} icon="fa-star"/>
                <HotelFacility title="Phòng tắm" items={product.facilities.bathroom} icon="fa-bath"/>
                <HotelFacility title="Phòng ngủ" items={product.facilities.bedroom} icon="fa-bed"/>
                <HotelFacility title="Tầm nhìn" items={product.facilities.view} icon="fa-mountain-sun"/>
                <HotelFacility title="Ngoài trời" items={product.facilities.outdoors} icon="fa-tree"/>
                <HotelFacility title="Ăn uống" items={product.facilities.food_and_drink} icon="fa-utensils"/>
                <HotelFacility title="Internet" items={product.facilities.internet} icon="fa-wifi"/>
                <HotelFacility title="Bãi đỗ xe" items={product.facilities.parking} icon="fa-square-parking"/>
                <HotelFacility title="Hoạt động" items={product.facilities.activities} icon="fa-person-running"/>
                <HotelFacility title="Dịch vụ lễ tân" items={product.facilities.front_desk_services}
                               icon="fa-bell-concierge"/>
                <HotelFacility title="Dịch vụ vệ sinh" items={product.facilities.cleaning_services} icon="fa-broom"/>
                <HotelFacility title="Tiện nghi chung" items={product.facilities.general}/>
                <HotelFacility title="Hồ bơi và Spa" items={product.facilities.pool_and_spa} icon="fa-spa"/>
            </div>
        </section>
        <section className="section-house-rules flex vertical">
            <h1>Quy định chung</h1>
            <div className="list-house-rules">
                <HotelHouseRule title={product.house_rules.check_in.title}
                                description={product.house_rules.check_in.description} icon="fa-right-to-bracket"/>
                <HotelHouseRule title={product.house_rules.check_out.title}
                                description={product.house_rules.check_out.description} icon="fa-right-from-bracket"/>
                <HotelHouseRule title={product.house_rules.cancellation.title}
                                description={product.house_rules.cancellation.description} icon="fa-calendar-xmark"/>
                <HotelHouseRule title={product.house_rules.children.title}
                                description={product.house_rules.children.description} icon="fa-child"/>
                <HotelHouseRule title={product.house_rules.extra_beds.title}
                                description={product.house_rules.extra_beds.description} icon="fa-bed"/>
                <HotelHouseRule title={product.house_rules.pets.title}
                                description={product.house_rules.pets.description} icon="fa-paw"/>
                <HotelHouseRule title={product.house_rules.payment.title}
                                description={product.house_rules.payment.description} icon="fa-credit-card"/>
                <HotelHouseRule title={product.house_rules.smoking.title}
                                description={product.house_rules.smoking.description} icon="fa-smoking"/>
                <HotelHouseRule title={product.house_rules.parties.title}
                                description={product.house_rules.parties.description} icon="fa-champagne-glasses" noBottomBorder/>
            </div>
        </section>
        {showLoginModal && <LoginPopup onClose={() => setShowLoginModal(false)}/>}
    </div>);
}
