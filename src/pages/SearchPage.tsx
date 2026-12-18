import "../css/SearchPage.css";

import {useState, useEffect} from "react";
import {useNavigate, useSearchParams} from "react-router";

import SearchBarTour from "../components/search/SearchBarTour.tsx";
import SearchBarFlight from "../components/search/SearchBarFlight.tsx";
import SearchBarHotel from "../components/search/SearchBarHotel.tsx";
import SearchBarAttractions from "../components/search/SearchBarAttractions.tsx";
import SearchBarADay from "../components/search/SearchBarADay.tsx";
import Filters from "../components/Filters.tsx";

import ListProducts from "../components/ListProducts.tsx";
import ListFlights from "../components/flight/ListFlight.tsx";

export function SearchPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const type = searchParams.get("type") || "tour";
    const autoSearch = searchParams.get("autoSearch") === "true";
    const airport = searchParams.get("airport") || "";

    const [tripType, setTripType] = useState("round_trip");
    const [isSearched, setIsSearched] = useState(false);

    // tour
    const [selectedLocation, setSelectedLocation] = useState("");
    const [selectedCountry, setSelectedCountry] = useState("");

    useEffect(() => {
        setIsSearched(autoSearch || type === "attraction" || type === "a-day-tour");
        setSelectedLocation("");
    }, [type, autoSearch, airport]);

    const listLocations = [
        {
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb5zqSInmc5mwbgVfU23PfCcwoOApwl-bO7L3g1NsIRA&s=10",
            name: "Phú Quốc"
        },
        {
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzuc8MT9MHVM_iX-ShGZKYIdfAlNJUXmtJMlWOdfagww&s=10",
            name: "Đà Lạt"
        },
        {
            image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600",
            name: "Đà Nẵng"
        }
    ];
    const [activeZone, setActiveZone] = useState("Châu Á");
    const listZonesAndCountries: Record<string, any[]> = {
        "Châu Á": [
            {
                name: "Nhật Bản",
                image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600"
            },
            {
                name: "Hàn Quốc",
                image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=600"
            },
            {
                name: "Thái Lan",
                image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600"
            },
            {
                name: "Singapore",
                image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600"
            },
        ],
        "Châu Âu": [
            {
                name: "Pháp",
                image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
            },
            {
                name: "Ý",
                image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600"
            },
            {
                name: "Thụy Sĩ",
                image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600"
            },
            {
                name: "Anh",
                image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600"
            },
        ]
    };
    const listCountries = [
        {
            image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=600",
            name: "Việt Nam"
        },
        {
            image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600",
            name: "Singapore"
        },
        {
            image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600",
            name: "Thái Lan"
        },
        {
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600",
            name: "Nhật Bản"
        },
    ];

    const hotelTypes = [
        {
            id: 1,
            name: "Khách sạn sang trọng",
            image: "https://static-new.lhw.com/HotelImages/Final/LW2830/lw2830_68551992_960x540.jpg",
        },
        {
            id: 2,
            name: "Resort nghỉ dưỡng",
            image: "https://www.greatsmallhotels.com/photos/110952_chen-sea-resort-%26-spa-phu-quoc_.jpg",
        },
        {
            id: 3,
            name: "Khách sạn ven biển",
            image: "https://watercothailand.com/waterco/case-studies/pool-and-spa/Asteria%20Mui%20Ne%20Resort/image-thumb__13223__auto_e71c72d5065b98a50574675c44de6281/z5057776665127_bc22e74926939608e1429a545864c836.jpeg",
        },
        {
            id: 4,
            name: "Khách sạn giữa thiên nhiên",
            image: "https://originalasia.nl/assets/uploads/2023/08/Topas-Ecolodge-Sapa-Rondreis-Vietnam-Vakantie-Original-Asia-Pool03.jpeg",
        },
    ];

    return (<>
        <div className="container">
            <div className="search-bar">
                {type === "tour" && (<SearchBarTour onSearch={() => {
                    setIsSearched(true);
                    setSelectedLocation("");
                    setSelectedCountry("");
                }}/>)}
                {type === "flight" && (
                    <SearchBarFlight tripType={tripType} setTripType={setTripType}
                                     onSearch={() => setIsSearched(true)}/>
                )}
                {type === "hotel" && (
                    <SearchBarHotel onSearch={() => setIsSearched(true)}/>)}
                {type === "attraction" && (<SearchBarAttractions onSearch={() => setIsSearched(true)}/>)}
                {type === "a-day-tour" && (<SearchBarADay onSearch={() => setIsSearched(true)}/>)}
            </div>
            {isSearched ? (<div className="split-box-search grid">
                <div className="filter-box">
                    <Filters type={type}/>
                    {type === "a-day-tour" && (<Filters type="tour"/>)}
                </div>
                <div className="search-main">
                    {type === "tour" && isSearched && (
                        <ListProducts type="tour" pagination={true} location={selectedLocation} country={selectedCountry}/>)}
                    {type === "flight" && (<ListFlights tripType={tripType} airport={airport}/>)}
                    {type === "hotel" && (<ListProducts type="hotel" pagination={true} location={selectedLocation}/>)}
                    {type === "attraction" && (<ListProducts type="attraction" pagination={true}/>)}
                    {type === "a-day-tour" && (<ListProducts type="a-day-tour" pagination={true}/>)}
                </div>
            </div>) : (<div className="search-box-startup">
                {type === "tour" && (<div className="section-tour not-searched">
                    <section className="section-nearby-destinations">
                        <h1>Địa đến gần đây</h1>
                        <div className="list-locations grid">
                            {listLocations.map((loc: any) => (
                                <div className="location-card" onClick={() => {
                                    setSelectedCountry("");
                                    setSelectedLocation(loc.name);
                                    setIsSearched(true);
                                }}>
                                    <img src={loc.image} alt=""/>
                                    <span>{loc.name}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                    <section className="section-more-destinations">
                        <h1>Khám phá thêm nhiều nơi</h1>
                        <div className="filter-zones flex horizontal">
                            {Object.keys(listZonesAndCountries).map((zone) => (
                                <span className={activeZone === zone ? "active" : ""}
                                      onClick={() => setActiveZone(zone)}>{zone}</span>
                            ))}
                        </div>
                        <div className="list-locations grid">
                            {listZonesAndCountries[activeZone].map((loc: any) => (
                                <div className="location-card" onClick={() => {
                                    setSelectedCountry(loc.name);
                                    setSelectedLocation("");
                                    setIsSearched(true);
                                }}>
                                    <img src={loc.image} alt={loc.name}/>
                                    <span>{loc.name}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>)}
                {type === "flight" && (<div className="section-flight not-searched">
                    <section className="section-explore-map">
                        <h1>Khám phá bản đồ</h1>
                        <div className="map" onClick={() => navigate("/map")} role="button">
                            <button><i className="fa-solid fa-globe"></i> Mở bản đồ</button>
                            <img
                                src="https://xx.bstatic.com/xdata/images/xphoto/1280x823/600923601.jpg?k=3f6f62dc288dbabe2fc78965a0294886e9f407a4fbaa26bb3fcdfd17fd1714c4&o="
                                alt=""/>
                        </div>
                    </section>
                    <section className="section-explore-country">
                        <h1>Khám phá theo nước</h1>
                        <span>Tìm kiếm những chuyến bay đang thịnh hành</span>
                        <div className="list-countries grid">
                            {listCountries.map((country: any) => (
                                <div className="country-card" onClick={() => navigate(`/map?country=${country.name}`)}>
                                    <img src={country.image} alt=""/>
                                    <span>{country.name}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>)}
                {type === "hotel" && (<div className="section-flight not-searched">
                    <div className="hotel-page">
                        <section className="section-trending">
                            <h1>Điểm đến lưu trú nổi bật</h1>
                            <span>Khám phá những thành phố có nhiều lựa chọn khách sạn hấp dẫn</span>

                            <div className="list-destinations top-grid grid">
                                <div className="destination-item" onClick={() => {
                                    setSelectedLocation("Thành phố Hồ Chí Minh");
                                    setSelectedCountry("");
                                    setIsSearched(true);
                                }}>
                                    <img
                                        src="https://relievedgroup.com/ho-chi-minh-investigation-visual.png"
                                        alt="Thành phố Hồ Chí Minh"
                                    />
                                    <h2>Thành phố Hồ Chí Minh</h2>
                                </div>
                                <div className="destination-item" onClick={() => {
                                    setSelectedLocation("Hà Nội");
                                    setSelectedCountry("");
                                    setIsSearched(true);
                                }}>
                                    <img
                                        src="https://quocphongthudo.com.vn/upload/2001606/20241007/21222_2043a.jpg"
                                        alt="Hà Nội"
                                    />
                                    <h2>Hà Nội</h2>
                                </div>
                            </div>
                            <div className="list-destinations down-grid grid">
                                <div className="destination-item" onClick={() => {
                                    setSelectedLocation("Vũng Tàu");
                                    setSelectedCountry("");
                                    setIsSearched(true);
                                }}>
                                    <img
                                        src="https://statics.vinpearl.com/vung-tau-07_1685115644.jpg"
                                        alt="Vũng Tàu"
                                    />
                                    <h2>Vũng Tàu</h2>
                                </div>

                                <div className="destination-item" onClick={() => {
                                    setSelectedLocation("Đà Nẵng");
                                    setSelectedCountry("");
                                    setIsSearched(true);
                                }}>
                                    <img
                                        src="https://images.unsplash.com/photo-1559592413-7cec4d0cae2b"
                                        alt="Đà Nẵng"
                                    />
                                    <h2>Đà Nẵng</h2>
                                </div>

                                <div className="destination-item" onClick={() => {
                                    setSelectedLocation("Đà Lạt");
                                    setSelectedCountry("");
                                    setIsSearched(true);
                                }}>
                                    <img
                                        src="https://www.vietnamairlines.com/~/media/SEO-images/2025%20SEO/Traffic%20TV/ho-xuan-huong-da-lat/thumb-ho-xuan-huong.jpg"
                                        alt="Đà Lạt"
                                    />
                                    <h2>Đà Lạt</h2>
                                </div>
                            </div>
                        </section>
                        <section className="section-beaches">
                            <h1>Khám phá khách sạn theo phong cách</h1>
                            <span>Tìm kiếm không gian lưu trú phù hợp với kỳ nghỉ của bạn</span>
                            <div className="list-beaches grid">
                                {hotelTypes.map((hotel) => (
                                    <div className="beach-item" key={hotel.id}>
                                        <img src={hotel.image} alt={hotel.name}/>
                                        <h2>{hotel.name}</h2>
                                    </div>
                                ))}
                            </div>
                        </section>
                        <section className="section-hotels">
                            <h1>Khách sạn nổi bật</h1>
                            <ListProducts type="hotel" start={1} end={5} tourType="domestic" sliding={true}/>
                        </section>
                    </div>
                </div>)}
            </div>)}
        </div>
    </>);
}